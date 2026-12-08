import { ApiError } from './ApiError'


export async function request<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(path, options);

  if (!response.ok) {
    throw new ApiError(response.status);
  }

  return response.json();
}
