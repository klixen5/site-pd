import { clearLists, listQuery, query, request, send } from '@/shared/api'
import type { Draft, Summary } from '../model/types'

export const testApi = {
  list: listQuery<Summary>('/api/tests'),
  details: (id: string) => query<Summary>('/api/tests/' + id),
  draft: (id: string) => query<Draft>('/api/admin/tests/' + id),
  async save(data: Draft, id?: string) {
    await send(id ? '/api/tests/' + id : '/api/tests', data, id ? 'PUT' : 'POST')
    clearLists()
  },
  async archive(id: string) {
    await request<void>('/api/tests/' + id, { method: 'DELETE' })
    clearLists()
  },
}
