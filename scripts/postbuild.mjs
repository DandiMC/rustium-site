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

const dist = fileURLToPath(new URL('../dist', import.meta.url))
const REPO = 'DandiMC/Rustium'
const ENDPOINT = `https://api.github.com/repos/${REPO}/releases/latest`

writeFileSync(`${dist}/.nojekyll`, '')

async function writeReleaseSnapshot() {
  const headers = { accept: 'application/vnd.github+json' }
  // Actions passes its token in, which lifts the 60-calls-per-hour limit.
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`

  const response = await fetch(ENDPOINT, { headers })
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

try {
  const version = await writeReleaseSnapshot()
  console.log(`release-fallback.json: snapshot of v${version}`)
} catch (error) {
  // A network problem must not fail a deploy: without the snapshot the page
  // still falls back to the last release this browser saw.
  console.warn(`release-fallback.json: skipped (${error.message})`)
}
