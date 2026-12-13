import { request, send } from '@/shared/api'
import type { User } from '../model/types'

export const userApi = {
  current: (signal: AbortSignal) => request<User>('/api/users/me', { signal }),
  logout: () => send<void>('/api/auth/logout'),
}
