import * as usersRepository from './users.repository.js'
import type { User, CreateUserData, UserCredentials } from './users.types.js'
import { AppError } from '../../shared/errors/AppError.js'


export async function findById(id: string): Promise<User | null> {
  return usersRepository.findById(id)
}

export async function findByEmail(email: string): Promise<User | null> {
  return usersRepository.findByEmail(email)
}

export async function findCredentialsByEmail(email: string): Promise<UserCredentials | null> {
  return usersRepository.findCredentialsByEmail(email)
}

export async function create(data: CreateUserData): Promise<User> {
  const newUser = await usersRepository.create(data)

  if (newUser === null) {
    throw new AppError('CONFLICT', 'Email already exists')
  }

  return newUser
}