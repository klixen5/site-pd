import type { Actor } from '../domain/Actor.js'
import { AppError } from './AppError.js'

export function requireAdmin(user: Actor) {
  if (user.role !== 'admin') throw new AppError('FORBIDDEN', 'Требуются права администратора')
}
