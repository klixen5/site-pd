import { request } from './client.ts'

export interface Query<T> {
  key: string
  load: (signal: AbortSignal) => Promise<T>
}

export function query<T>(path: string): Query<T> {
  return { key: path, load: (signal) => request<T>(path, { signal }) }
}

// Only cache successful lists. Ignore late responses after logout or a write.
let generation = 0
export function clearLists() {
  generation++
  for (const reset of resets) reset()
}
const resets = new Set<() => void>()

export function listQuery<T>(path: string): Query<T[]> {
  let cached: { data: T[]; until: number } | undefined
  resets.add(() => { cached = undefined })
  return {
    key: path,
    async load(signal) {
      if (cached && cached.until > Date.now()) return cached.data
      const version = generation
      const data = await request<T[]>(path, { signal })
      if (!signal.aborted && generation === version)
        cached = { data, until: Date.now() + 15000 }
      return data
    },
  }
}
