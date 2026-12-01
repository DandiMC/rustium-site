import { useEffect, useState } from 'react'

import { fallbackRelease, fetchLatestRelease, type Release } from './release'

// One lookup per page load, shared by every section that shows the version.
let cached: Release | null = null
let inFlight: Promise<Release> | null = null

function load(): Promise<Release> {
  if (cached) return Promise.resolve(cached)
  if (!inFlight) {
    inFlight = fetchLatestRelease()
      .then((release) => {
        cached = release
        return release
      })
      .finally(() => {
        inFlight = null
      })
  }
  return inFlight
}

export function useLatestRelease(): Release {
  const [release, setRelease] = useState<Release>(cached ?? fallbackRelease)

  useEffect(() => {
    if (cached) return
    let active = true
    void load().then((next) => {
      if (active) setRelease(next)
    })
    return () => {
      active = false
    }
  }, [])

  return release
}
