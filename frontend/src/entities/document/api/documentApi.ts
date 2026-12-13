import { clearLists, listQuery, request } from '@/shared/api'
import type { DocumentItem } from '../model/types'

export const documentApi = {
  list: listQuery<DocumentItem>('/api/documents'),
  download: (id: string) => '/api/documents/' + id + '/file',
  async remove(id: string) {
    await request<void>('/api/documents/' + id, { method: 'DELETE' })
    clearLists()
  },
  async upload(params: URLSearchParams, file: File) {
    await request('/api/documents?' + params, {
      method: 'POST',
      headers: { 'Content-Type': 'application/pdf' },
      body: file,
    })
    clearLists()
  },
}
