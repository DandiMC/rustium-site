import { brand } from '../content'
import { asset } from './asset'

// The release shown on the page. It is read straight from GitHub in the
// browser, so the site stays static and a new release shows up with no rebuild.
export type Release = {
  version: string
  tag: string
  name: string
  htmlUrl: string
  publishedAt: string
  installer: {
    name: string
    size: number
    sha256: string | null
    url: string
  } | null
  /** True when these numbers did not come from a live GitHub answer. */
  degraded: boolean
}

const REPO = 'DandiMC/Rustium'
const ENDPOINT = `https://api.github.com/repos/${REPO}/releases/latest`

// Snapshot of releases/latest written into dist/ on every build by
// scripts/postbuild.mjs. It is never older than the last deploy, so a visitor
// whose browser cannot reach the API still sees the current version instead of
// whatever number was hand-written in the source.
const SNAPSHOT_URL = asset('release-fallback.json')

// GitHub allows 60 unauthenticated calls per hour per IP. A successful answer
// is reused for ten minutes; a failed one is never stored, so a GitHub hiccup
// or a rate limit cannot pin an old version on the page.
const CACHE_KEY = 'rustium.release.v2'
const CACHE_MS = 10 * 60 * 1000

// The last live answer this browser got. Unlike the session cache it has no
// expiry: if GitHub is down, yesterday's real version beats a stale constant.
const LAST_GOOD_KEY = 'rustium.release.last'

type GithubAsset = {
  name: string
  size: number
  browser_download_url: string
  digest?: string | null
}

type GithubRelease = {
  tag_name?: string
  name?: string | null
  html_url?: string
  published_at?: string | null
  assets?: GithubAsset[]
}

/** Windows-style megabytes (MiB), one decimal, in the reader's locale. */
export function formatBytes(bytes: number, intl: string): string {
  const value = new Intl.NumberFormat(intl, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(
    bytes / 1024 / 1024,
  )
  return `${value} MB`
}

export function formatDate(iso: string, intl: string): string {
  const date = new Date(iso)
  if (!iso || Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat(intl, { day: 'numeric', month: 'short', year: 'numeric' }).format(date)
}

/** The last resort, only used before the snapshot file could be read. */
export const fallbackRelease: Release = {
  version: brand.version,
  tag: `v${brand.version}`,
  name: `Rustium ${brand.version}`,
  htmlUrl: `${brand.repo}/releases/tag/v${brand.version}`,
  publishedAt: '',
  installer: {
    name: brand.installer,
    size: brand.sizeBytes,
    sha256: brand.sha256,
    url: brand.download,
  },
  degraded: true,
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function toRelease(data: GithubRelease): Release {
  const asset = data.assets?.find((a) => /\.exe$/i.test(a.name)) ?? data.assets?.[0]
  const version = (data.tag_name ?? '').replace(/^v/i, '')
  if (!version) throw new Error('GitHub returned a release without a tag.')

  return {
    version,
    tag: data.tag_name ?? `v${version}`,
    name: data.name ?? `Rustium ${version}`,
    htmlUrl: data.html_url ?? `${brand.repo}/releases/latest`,
    publishedAt: data.published_at ?? '',
    installer: asset
      ? {
          name: asset.name,
          size: asset.size,
          sha256: asset.digest?.replace(/^sha256:/i, '') ?? null,
          url: asset.browser_download_url,
        }
      : null,
    degraded: false,
  }
}

/** Reads a release saved by this file (cache, last good answer or snapshot). */
function parseStored(value: unknown): Release | null {
  if (!isRecord(value)) return null
  const version = typeof value.version === 'string' ? value.version.trim() : ''
  if (!version) return null

  const rawInstaller = isRecord(value.installer) ? value.installer : null
  const installerUrl = rawInstaller && typeof rawInstaller.url === 'string' ? rawInstaller.url : ''
  const installer =
    rawInstaller && installerUrl
      ? {
          name: typeof rawInstaller.name === 'string' ? rawInstaller.name : `Rustium-${version}-setup.exe`,
          size:
            typeof rawInstaller.size === 'number' && Number.isFinite(rawInstaller.size)
              ? rawInstaller.size
              : 0,
          sha256: typeof rawInstaller.sha256 === 'string' ? rawInstaller.sha256 : null,
          url: installerUrl,
        }
      : null

  return {
    version,
    tag: typeof value.tag === 'string' && value.tag ? value.tag : `v${version}`,
    name: typeof value.name === 'string' && value.name ? value.name : `Rustium ${version}`,
    htmlUrl:
      typeof value.htmlUrl === 'string' && value.htmlUrl ? value.htmlUrl : `${brand.repo}/releases/latest`,
    publishedAt: typeof value.publishedAt === 'string' ? value.publishedAt : '',
    installer,
    degraded: true,
  }
}

function readCache(): Release | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const cached = JSON.parse(raw) as { at: number; release: Release }
    if (!cached.release || Date.now() - cached.at > CACHE_MS) return null
    return { ...cached.release, degraded: false }
  } catch {
    return null
  }
}

function writeCache(release: Release) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), release }))
  } catch {
    // Storage full or blocked: the next visit simply asks GitHub again.
  }
}

function clearCache() {
  try {
    sessionStorage.removeItem(CACHE_KEY)
  } catch {
    // Nothing to clear.
  }
}

function readLastGood(): Release | null {
  try {
    const raw = localStorage.getItem(LAST_GOOD_KEY)
    return raw ? parseStored(JSON.parse(raw)) : null
  } catch {
    return null
  }
}

function writeLastGood(release: Release) {
  try {
    localStorage.setItem(LAST_GOOD_KEY, JSON.stringify(release))
  } catch {
    // Private mode or a full quota: the snapshot still covers the next visit.
  }
}

async function readSnapshot(): Promise<Release | null> {
  try {
    const response = await fetch(SNAPSHOT_URL, { cache: 'no-store' })
    if (!response.ok) return null
    return parseStored(await response.json())
  } catch {
    return null
  }
}

/** What to show when GitHub cannot be reached: newest known version first. */
async function recoveredRelease(): Promise<Release> {
  return readLastGood() ?? (await readSnapshot()) ?? fallbackRelease
}

export async function fetchLatestRelease(): Promise<Release> {
  const cached = readCache()
  if (cached) return cached

  try {
    // cache: 'no-store' keeps the browser from answering with its own stale
    // copy of the API response.
    const response = await fetch(ENDPOINT, {
      headers: { accept: 'application/vnd.github+json' },
      cache: 'no-store',
    })
    if (!response.ok) throw new Error(`GitHub answered ${response.status}.`)
    const release = toRelease((await response.json()) as GithubRelease)
    writeCache(release)
    writeLastGood(release)
    return release
  } catch {
    clearCache()
    return recoveredRelease()
  }
}
