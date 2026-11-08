import { authHeaders, authHeadersMultipart } from './client'

export function getDocuments() {
  return fetch('/api/documents')
}

export function createDocument(data) {
  return fetch('/api/admin/documents', { method: 'POST', headers: authHeadersMultipart(), body: data })
}

export function deleteDocument(id) {
  return fetch(`/api/admin/documents/${id}`, { method: 'DELETE', headers: authHeaders() })
}
