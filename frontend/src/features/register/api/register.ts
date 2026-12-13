import { request } from '@/shared/api'


export interface RegisterData {
  name: string
  email: string
  password: string
}

export async function register({ name, email, password }: RegisterData): Promise<void> {
  await request<void>('/api/auth/register', {
    method: 'POST',
    notifyUnauthorized: false,
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name, email, password })
  })
}
