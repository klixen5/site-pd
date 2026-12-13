import type { User } from '@/entities/user'
import { request } from '@/shared/api'


export interface LoginData {
  email: string
  password: string
}

export async function login({ email, password }: LoginData): Promise<User> {
  const response = await request<User>('/api/auth/login', {
    method: 'POST',
    notifyUnauthorized: false,
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  })

  return response
}
