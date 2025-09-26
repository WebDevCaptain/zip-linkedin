const BEST_TIMES_KEY = 'zip_best_times'

export interface BestTimesMap {
  [puzzleId: string]: number
}

export function loadBestTimes(): BestTimesMap {
  try {
    const raw = localStorage.getItem(BEST_TIMES_KEY)
    if (!raw) return {}
    return JSON.parse(raw) as BestTimesMap
  } catch {
    return {}
  }
}

export function saveBestTime(puzzleId: string, ms: number): void {
  const best = loadBestTimes()
  const current = best[puzzleId]
  if (current === undefined || ms < current) {
    best[puzzleId] = ms
    localStorage.setItem(BEST_TIMES_KEY, JSON.stringify(best))
  }
}

export function getBestTime(puzzleId: string): number | undefined {
  const best = loadBestTimes()
  return best[puzzleId]
}


