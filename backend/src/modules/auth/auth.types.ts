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

