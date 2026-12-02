import snapshot from '../data/builds.json'
import { asset } from './asset'

// The builds shown on the page. scripts/builds.mjs parses the launcher's
// docs/COMPARACION.md into dist/builds.json on every deploy, so the list, the
// count and the original/rebuilt badge follow the launcher instead of a copy
// typed into the dictionaries.
export type BuildKind = 'original' | 'rebuilt'

export type BuildEntry = {
  id: string
  /** `original` when the table still has a build of that version (JAR/DEV). */
  kind: BuildKind
}

// Written by scripts/postbuild.mjs, relative to the deploy base.
const LIST_URL = asset('builds.json')

function toEntry(value: unknown): BuildEntry | null {
  if (typeof value !== 'object' || value === null) return null
  const record = value as Record<string, unknown>
  const id = typeof record.id === 'string' ? record.id.trim() : ''
  if (!id) return null
  return { id, kind: record.kind === 'original' ? 'original' : 'rebuilt' }
}

/** Validates an answer, whether it came from dist/ or from the snapshot. */
export function parseBuilds(value: unknown): BuildEntry[] | null {
  if (typeof value !== 'object' || value === null) return null
  const list = (value as { builds?: unknown }).builds
  if (!Array.isArray(list)) return null

  const builds = list.map(toEntry).filter((entry): entry is BuildEntry => entry !== null)
  return builds.length > 0 ? builds : null
}

// The snapshot committed by `node scripts/builds.mjs --refresh`. It is the list
// the page starts with, and the one postbuild ships if GitHub is unreachable.
export const bundledBuilds: BuildEntry[] = parseBuilds(snapshot) ?? []

export async function fetchBuilds(): Promise<BuildEntry[]> {
  try {
    // cache: 'no-store' keeps a cached copy of an older deploy from sticking.
    const response = await fetch(LIST_URL, { cache: 'no-store' })
    if (response.ok) {
      const parsed = parseBuilds(await response.json())
      if (parsed) return parsed
    }
  } catch {
    // Offline or a blocked request: the bundled snapshot stands in.
  }
  return bundledBuilds
}

/** "0.25_SURVIVAL_TEST" reads badly inside a sentence. */
export function displayBuild(id: string): string {
  return id.replace(/_SURVIVAL_TEST$/i, '')
}

/**
 * The newest numbered build. The launcher's table is not sorted by version
 * (0.25 sits after 0.27), so picking the last row named the wrong build in
 * the copy.
 */
function newestBuild(builds: BuildEntry[]): BuildEntry | undefined {
  let newest: BuildEntry | undefined
  let highest = -1
  for (const build of builds) {
    const match = /^(\d+)\.(\d+)(?:\D|$)/.exec(build.id)
    if (!match) continue
    const version = Number(match[1]) * 1000 + Number(match[2])
    if (version > highest) {
      highest = version
      newest = build
    }
  }
  return newest ?? builds[builds.length - 1]
}

/** The {n} and {last} the copy leaves open for the build list. */
export function buildVars(builds: BuildEntry[]): { n: number; last: string } {
  return { n: builds.length, last: displayBuild(newestBuild(builds)?.id ?? '') }
}
