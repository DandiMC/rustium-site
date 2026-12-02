// The build list is not maintained by hand: the launcher documents every build
// in docs/COMPARACION.md, one table row per build with its base (JAR, DEV, REC,
// VÍDEO). Parsing that table keeps the site following the launcher instead of a
// copy that drifts behind it.
//
// `node scripts/builds.mjs --refresh` rewrites src/data/builds.json, the
// snapshot shipped when the deploy cannot reach GitHub.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const RAW = 'https://raw.githubusercontent.com/DandiMC/Rustium/master/docs/COMPARACION.md'
const SOURCE = 'https://github.com/DandiMC/Rustium/blob/master/docs/COMPARACION.md'
const SNAPSHOT = fileURLToPath(new URL('../src/data/builds.json', import.meta.url))

const TABLE = /^##\s+Las\s+.+?\s+builds\s*$/i
const ROW = /^\|\s*`([^`]+)`\s*\|\s*([^|]*)\|/

// JAR and DEV mean the build of that version is preserved; REC, VÍDEO and the
// rows the table leaves unmarked were rebuilt from another version.
function kindOf(mark) {
  return /^(JAR|DEV)$/i.test(mark) ? 'original' : 'rebuilt'
}

export function parseComparacion(markdown) {
  const lines = markdown.split(/\r?\n/)
  const start = lines.findIndex((line) => TABLE.test(line))
  if (start < 0) throw new Error('no "Las N builds" heading')

  const builds = []
  for (const line of lines.slice(start + 1)) {
    if (/^##\s/.test(line)) break
    const match = ROW.exec(line)
    if (!match) continue
    const id = match[1].trim()
    if (!id) continue
    const mark = match[2].replace(/\*\*/g, '').trim()
    builds.push({ id, mark, kind: kindOf(mark) })
  }
  if (builds.length === 0) throw new Error('the table has no rows')
  return builds
}

export async function fetchBuildsDoc() {
  const headers = { accept: 'text/plain' }
  // Actions passes its token in, which lifts the 60-calls-per-hour limit.
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`

  const response = await fetch(RAW, { headers })
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`)

  return {
    source: SOURCE,
    fetchedAt: new Date().toISOString(),
    builds: parseComparacion(await response.text()),
  }
}

export function readSnapshot() {
  return JSON.parse(readFileSync(SNAPSHOT, 'utf8'))
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const doc = await fetchBuildsDoc()
  writeFileSync(SNAPSHOT, `${JSON.stringify(doc, null, 2)}\n`)
  console.log(`src/data/builds.json: ${doc.builds.length} builds`)
}
