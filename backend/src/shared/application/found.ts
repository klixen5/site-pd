import { AppError } from './AppError.js'

export function found<T>(value: T | undefined | null): T {
  if (value == null) throw new AppError('NOT_FOUND', 'Запись не найдена')
  return value
}
