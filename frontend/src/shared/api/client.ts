import { ApiError } from './ApiError.ts'

interface RequestOptions extends RequestInit {
  notifyUnauthorized?: boolean
}

export async function request<T>(path: string, init: RequestOptions = {}): Promise<T> {
  const { notifyUnauthorized = true, ...options } = init
  const response = await fetch(path, options)
  if (!response.ok) {
    if (response.status === 401 && notifyUnauthorized)
      window.dispatchEvent(new Event('session-expired'))
    const body = await response.json().catch(() => null)
    throw new ApiError(response.status, body?.error?.message)
  }
  return response.status === 204 ? (undefined as T) : response.json()
}
export function send<T>(path: string, data: unknown = {}, method = 'POST') {
  return request<T>(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
}
