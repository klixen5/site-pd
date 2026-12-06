import type { User } from '../users/users.types.js'


export interface Session {
  id: string
  userId: string
  tokenHash: string
  createdAt: Date
  expiresAt: Date
}

export interface CreateSessionData {
  userId: string
  tokenHash: string
  expiresAt: Date
}

export interface LoginResult {
  user: User
  token: string
  expiresAt: Date
}

export interface AuthLocals {
  user: User
}