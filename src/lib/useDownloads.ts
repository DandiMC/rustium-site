import { useEffect, useState } from 'react'

import { fetchTotalDownloads } from './downloads'

// One lookup per page load, shared by every section that shows the counter.
let cached: number | null = null
let inFlight: Promise<number | null> | null = null

function load(): Promise<number | null> {
  if (cached !== null) return Promise.resolve(cached)
  if (!inFlight) {
    inFlight = fetchTotalDownloads()
      .then((total) => {
        cached = total
        return total
      })
      .finally(() => {
        inFlight = null
      })
  }
  return inFlight
}

export function useTotalDownloads(): number | null {
  const [total, setTotal] = useState<number | null>(cached)

  useEffect(() => {
    if (cached !== null) return
    let active = true
    void load().then((next) => {
      if (active) setTotal(next)
    })
    return () => {
      active = false
    }
  }, [])

  return total
}
