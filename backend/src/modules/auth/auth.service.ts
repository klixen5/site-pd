import type { RegisterData, LoginData } from './auth.schemas.js'
import type { LoginResult } from './auth.types.js'
import type { User } from '../users/users.types.js'
import { hashPassword, verifyPassword } from './lib/password.js'
import { generateToken, hashToken } from './lib/token.js'
import * as usersService from '../users/users.service.js'
import * as authRepository from './auth.repository.js'
import { AppError } from '../../shared/errors/AppError.js'
import { env } from '../../config/env.js'


export async function register(data: RegisterData): Promise<User> {
  const { email, name, password } = data
  const passwordHash = await hashPassword(password)
  
  return usersService.create({ email, name, passwordHash })
}

export async function login(data: LoginData): Promise<LoginResult> {
  const { email, password } = data
  const userCredentials = await usersService.findCredentialsByEmail(email)

  if (userCredentials === null) {
    throw new AppError('UNAUTHENTICATED', 'Invalid email or password')
  }

  const isLogin = await verifyPassword(password, userCredentials.passwordHash)

  if (!isLogin) {
    throw new AppError("UNAUTHENTICATED", "Invalid email or password");
  }

  const { passwordHash, ...user } = userCredentials

  const token = generateToken()
  const tokenHash = hashToken(token)
  const expiresAt = new Date(Date.now() + env.sessionTtlSeconds * 1000)

  await authRepository.create({ userId: user.id, tokenHash, expiresAt })

  return { user, token, expiresAt }
}

export async function authenticate(token: string): Promise<User> {
  const tokenHash = hashToken(token)
  const session = await authRepository.findByTokenHash(tokenHash)

  if (session === null || session.expiresAt.getTime() <= Date.now()) {
    throw new AppError("UNAUTHENTICATED", "Invalid session");
  }

  const user = await usersService.findById(session.userId)

  if (user === null) {
    throw new AppError('UNAUTHENTICATED', 'Invalid session')
  }

  return user
}

export async function logout(token: string): Promise<void> {
  const tokenHash = hashToken(token)
  return authRepository.deleteByTokenHash(tokenHash)
}