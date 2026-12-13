import { clearLists, query, send } from '@/shared/api'
import type { Answer, Attempt } from '../model/types'

export const attemptApi = {
  details: (id: string) => query<Attempt>('/api/attempts/' + id),
  start: (testId: string) => send<Attempt>('/api/tests/' + testId + '/attempts'),
  async submit(id: string, answers: Answer[]) {
    try {
      await send('/api/attempts/' + id + '/submit', { answers })
    } finally {
      // Another tab may already have completed the attempt.
      clearLists()
    }
  },
}
