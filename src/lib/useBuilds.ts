import { useEffect, useState } from 'react'

import { bundledBuilds, fetchBuilds, type BuildEntry } from './builds'

// One lookup per page load, shared by every section that counts or lists builds.
let cached: BuildEntry[] | null = null
let inFlight: Promise<BuildEntry[]> | null = null

function load(): Promise<BuildEntry[]> {
  if (!inFlight) {
    inFlight = fetchBuilds()
      .then((builds) => {
        cached = builds
        return builds
      })
      .finally(() => {
        inFlight = null
      })
  }
  return inFlight
}

export function useBuilds(): BuildEntry[] {
  const [builds, setBuilds] = useState<BuildEntry[]>(cached ?? bundledBuilds)

  useEffect(() => {
    if (cached) return
    let active = true
    void load().then((next) => {
      if (active) setBuilds(next)
    })
    return () => {
      active = false
    }
  }, [])

  return builds
}
