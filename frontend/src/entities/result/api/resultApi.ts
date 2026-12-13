import { listQuery, query } from '@/shared/api'
import type { HistoryItem, Result } from '../model/types'

export const resultApi = {
  history: listQuery<HistoryItem>('/api/attempts'),
  details: (id: string) => query<Result>('/api/attempts/' + id + '/result'),
}
