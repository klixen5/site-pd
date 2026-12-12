import type { User, UserCredentials, CreateUserData } from '../domain/user.js'
import { AppError } from './AppError.js'

export interface Accounts {
  create(data: CreateUserData): Promise<User | null>
  credentials(email: string): Promise<UserCredentials | null>
  saveSession(id: string, hash: string, end: Date): Promise<void>
  current(hash: string): Promise<User | null>
  revoke(hash: string): Promise<void>
}
interface Secrets {
  hashPassword(password: string): Promise<string>
  verifyPassword(hash: string, password: string): Promise<boolean>
  generateToken(): string
  hashToken(token: string): string
}

export function identity(accounts: Accounts, secrets: Secrets, ttlSeconds: number) {
  return {
    async register({ name, email, password }: { name: string; email: string; password: string }) {
      const user = await accounts.create({
        name,
        email,
        passwordHash: await secrets.hashPassword(password),
      })
      if (!user) throw new AppError('CONFLICT', 'Почта уже зарегистрирована')
      return user
    },
    async login({ email, password }: { email: string; password: string }) {
      const record = await accounts.credentials(email)
      if (!record || !(await secrets.verifyPassword(record.passwordHash, password)))
        throw new AppError('UNAUTHENTICATED', 'Неверная почта или пароль')
      const { passwordHash, ...user } = record
      const token = secrets.generateToken()
      const expires = new Date(Date.now() + ttlSeconds * 1000)
      await accounts.saveSession(user.id, secrets.hashToken(token), expires)
      return { user, token, expires }
    },
    async authenticate(token?: string) {
      const user = token && (await accounts.current(secrets.hashToken(token)))
      if (!user) throw new AppError('UNAUTHENTICATED', 'Войдите в систему')
      return user
    },
    async logout(token?: string) {
      if (token) await accounts.revoke(secrets.hashToken(token))
    },
  }
}
export function requireAdmin(user: User) {
  if (user.role !== 'admin') throw new AppError('FORBIDDEN', 'Требуются права администратора')
}
