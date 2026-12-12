import type { User } from '../domain/user.js'
import { requireAdmin } from './identity.js'
import { AppError } from './AppError.js'
import { found } from './learning.js'
export interface DocumentInfo {
  section: 'trainings' | 'documents'
  title: string
  category: string
  filename: string
}
export interface Files {
  list(): Promise<(DocumentInfo & { id: string })[]>
  save(data: DocumentInfo, bytes: Uint8Array): Promise<string>
  read(id: string): Promise<{ filename: string; bytes: Uint8Array } | undefined>
  remove(id: string): Promise<boolean>
}
export function documents(files: Files) {
  return {
    list: () => files.list(),
    async download(id: string) {
      return found(await files.read(id))
    },
    async upload(user: User, data: DocumentInfo, bytes: Uint8Array) {
      requireAdmin(user)
      if (
        !bytes ||
        !(bytes instanceof Uint8Array) ||
        String.fromCharCode(...bytes.slice(0, 5)) !== '%PDF-'
      )
        throw new AppError('VALIDATION_ERROR', 'Выберите PDF-файл')
      return { id: await files.save(data, bytes) }
    },
    async remove(user: User, id: string) {
      requireAdmin(user)
      if (!(await files.remove(id))) throw new AppError('NOT_FOUND', 'Документ не найден')
    },
  }
}
