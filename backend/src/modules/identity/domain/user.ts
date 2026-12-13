import type { Actor } from '../../../shared/domain/Actor.js'

export interface User extends Actor {
  email: string
  name: string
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
