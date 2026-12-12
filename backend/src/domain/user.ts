export type UserRole = 'admin' | 'user'

export interface UserRow {
  id: string
  email: string
  name: string
  password_hash: string
  role: UserRole
  created_at: Date
}

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  createdAt: Date
}

export interface CreateUserData {
  email: string
  name: string
  passwordHash: string
}

export interface UserCredentials extends User {
  passwordHash: string
}
