import { authHeaders } from './client'

export function getUserStats(userId) {
  return fetch(`/api/user-stats/${userId}`, { headers: authHeaders() })
}

export function getTestResults(userId) {
  return fetch(`/api/test-results/${userId}`, { headers: authHeaders() })
}

export function getTests() {
  return fetch('/api/tests', { headers: authHeaders() })
}

export function getTestQuestions(testId) {
  return fetch(`/api/test-questions/${testId}`, { headers: authHeaders() })
}

export function checkTest(testId, data) {
  return fetch(`/api/test-check/${testId}`, { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) })
}

export function saveTestResult(data) {
  return fetch('/api/test-results', { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) })
}

export function createTest(data) {
  return fetch('/api/admin/tests', { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) })
}

export function deleteTest(id) {
  return fetch(`/api/admin/tests/${id}`, { method: 'DELETE', headers: authHeaders() })
}
