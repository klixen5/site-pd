import { authHeaders } from './client'

export function getTrainings() {
  return fetch('/api/training')
}

export function createTraining(data) {
  return fetch('/api/admin/trainings', { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) })
}

export function deleteTraining(id) {
  return fetch(`/api/admin/trainings/${id}`, { method: 'DELETE', headers: authHeaders() })
}
