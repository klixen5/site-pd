import { ApiError } from './ApiError'


export async function request<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(path, options);

  if (!response.ok) {
    throw new ApiError(response.status);
  }

  const body = await response.text()

  if (body === '') {
    return undefined as T
  }

  return JSON.parse(body) as T
}
