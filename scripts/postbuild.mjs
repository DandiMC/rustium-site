// GitHub Pages runs the output through Jekyll unless .nojekyll is present,
// and Jekyll would drop files it does not expect. Vite's build needs none of
// that, so the marker is the whole static step.
//
// The other output is a snapshot of the latest GitHub release. The page reads
// the API live; this file only covers a visitor whose browser cannot reach it,
// and being written here means it is current as of this deploy instead of a
// version someone typed into the source and forgot to bump.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { fetchBuildsDoc, readSnapshot } from './builds.mjs'

const dist = fileURLToPath(new URL('../dist', import.meta.url))
const REPO = 'DandiMC/Rustium'
const ENDPOINT = `https://api.github.com/repos/${REPO}/releases/latest`
const LIST_ENDPOINT = `https://api.github.com/repos/${REPO}/releases`

writeFileSync(`${dist}/.nojekyll`, '')

// Actions passes its token in, which lifts the 60-calls-per-hour limit.
function githubHeaders() {
  const headers = { accept: 'application/vnd.github+json' }
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  return headers
}

async function writeReleaseSnapshot() {
  const response = await fetch(ENDPOINT, { headers: githubHeaders() })
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`)

  const data = await response.json()
  const version = String(data.tag_name ?? '').replace(/^v/i, '')
  if (!version) throw new Error('the latest release has no tag')

  const assets = Array.isArray(data.assets) ? data.assets : []
  const installer = assets.find((item) => /\.exe$/i.test(item.name)) ?? assets[0]

  const release = {
    version,
    tag: data.tag_name ?? `v${version}`,
    name: data.name ?? `Rustium ${version}`,
    htmlUrl: data.html_url ?? `https://github.com/${REPO}/releases/latest`,
    publishedAt: data.published_at ?? '',
    installer: installer
      ? {
          name: installer.name,
          size: installer.size,
          sha256: installer.digest?.replace(/^sha256:/i, '') ?? null,
          url: installer.browser_download_url,
        }
      : null,
  }

  writeFileSync(`${dist}/release-fallback.json`, JSON.stringify(release))
  return version
}

// Total downloads across every release, so the counter on the page does not
// have to guess when GitHub is unreachable.
async function writeDownloadsSnapshot() {
  const response = await fetch(`${LIST_ENDPOINT}?per_page=100`, { headers: githubHeaders() })
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`)

  const releases = await response.json()
  if (!Array.isArray(releases)) throw new Error('GitHub returned no release list')

  const total = releases.reduce(
    (sum, release) =>
      sum +
      (Array.isArray(release.assets) ? release.assets : []).reduce(
        (assets, item) => assets + (Number(item.download_count) || 0),
        0,
      ),
    0,
  )

  writeFileSync(`${dist}/downloads.json`, JSON.stringify({ total }))
  return total
}

// The build list works like the release: parsed from the launcher's own table
// at deploy time, so a build added there shows up without anyone editing the
// site. The committed snapshot covers a deploy without network.
async function writeBuilds() {
  try {
    const doc = await fetchBuildsDoc()
    writeFileSync(`${dist}/builds.json`, JSON.stringify(doc))
    console.log(`builds.json: ${doc.builds.length} builds`)
  } catch (error) {
    writeFileSync(`${dist}/builds.json`, JSON.stringify(readSnapshot()))
    console.warn(`builds.json: skipped (${error.message}); shipped the committed snapshot`)
  }
}

try {
  const version = await writeReleaseSnapshot()
  console.log(`release-fallback.json: snapshot of v${version}`)
} catch (error) {
  // A network problem must not fail a deploy: without the snapshot the page
  // still falls back to the last release this browser saw.
  console.warn(`release-fallback.json: skipped (${error.message})`)
}

try {
  const total = await writeDownloadsSnapshot()
  console.log(`downloads.json: ${total} downloads`)
} catch (error) {
  console.warn(`downloads.json: skipped (${error.message})`)
}

await writeBuilds()
