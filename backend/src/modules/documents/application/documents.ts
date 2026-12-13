import { validatePdf } from '../domain/pdf.js'
import type { Actor } from '../../../shared/domain/Actor.js'
import { requireAdmin } from '../../../shared/application/access.js'
import { AppError } from '../../../shared/application/AppError.js'
import { found } from '../../../shared/application/found.js'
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
    async upload(user: Actor, data: DocumentInfo, bytes: Uint8Array) {
      requireAdmin(user)
      validatePdf(bytes)
      return { id: await files.save(data, bytes) }
    },
    async remove(user: Actor, id: string) {
      requireAdmin(user)
      if (!(await files.remove(id))) throw new AppError('NOT_FOUND', 'Документ не найден')
    },
  }
}
