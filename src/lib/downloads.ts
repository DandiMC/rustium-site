import { asset } from './asset'

// Total downloads across every Rustium release, summed from the GitHub API.
// GitHub counts one download per asset handed out, so this is the number the
// releases page itself would add up.
const REPO = 'DandiMC/Rustium'
const LIST_ENDPOINT = `https://api.github.com/repos/${REPO}/releases`
const PER_PAGE = 100
const MAX_PAGES = 5

// Snapshot written into dist/ on every build by scripts/postbuild.mjs, so a
// visitor whose browser cannot reach GitHub still sees a recent total.
const SNAPSHOT_URL = asset('downloads.json')

// The unauthenticated API allows 60 calls per hour per IP, so a live answer is
// reused for six hours; the number moves slowly anyway.
const CACHE_KEY = 'rustium.downloads.v1'
const CACHE_MS = 6 * 60 * 60 * 1000

type Stored = { total: number; at: number }
type GithubAsset = { download_count?: number | null }
type GithubRelease = { assets?: GithubAsset[] }

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function readCache(): Stored | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) return null
    const total = Number(parsed.total)
    const at = Number(parsed.at)
    if (!Number.isFinite(total) || total < 0 || !Number.isFinite(at)) return null
    return { total, at }
  } catch {
    return null
  }
}

function writeCache(total: number) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ total, at: Date.now() }))
  } catch {
    // Private mode or a full quota: the page still works without the cache.
  }
}

function totalOf(releases: GithubRelease[]): number {
  return releases.reduce(
    (sum, release) =>
      sum + (release.assets ?? []).reduce((assets, item) => assets + (Number(item.download_count) || 0), 0),
    0,
  )
}

async function fetchFromGithub(): Promise<number> {
  let total = 0
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const response = await fetch(`${LIST_ENDPOINT}?per_page=${PER_PAGE}&page=${page}`, {
      headers: { accept: 'application/vnd.github+json' },
    })
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`)
    const data: unknown = await response.json()
    if (!Array.isArray(data)) throw new Error('GitHub returned no release list')
    const releases = data as GithubRelease[]
    total += totalOf(releases)
    if (releases.length < PER_PAGE) return total
  }
  return total
}

async function fetchSnapshot(): Promise<number | null> {
  try {
    const response = await fetch(SNAPSHOT_URL, { cache: 'no-store' })
    if (!response.ok) return null
    const parsed: unknown = await response.json()
    if (!isRecord(parsed)) return null
    const total = Number(parsed.total)
    return Number.isFinite(total) && total >= 0 ? total : null
  } catch {
    return null
  }
}

export async function fetchTotalDownloads(): Promise<number | null> {
  const cached = readCache()
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.total

  try {
    const total = await fetchFromGithub()
    writeCache(total)
    return total
  } catch {
    // A failed lookup never replaces the last real total this browser saw.
    return cached?.total ?? (await fetchSnapshot())
  }
}
