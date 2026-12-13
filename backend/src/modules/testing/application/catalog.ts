import type { Actor } from '../../../shared/domain/Actor.js'
import { AppError } from '../../../shared/application/AppError.js'
import { found } from '../../../shared/application/found.js'
import { requireAdmin } from '../../../shared/application/access.js'
import { validateTest, type TestDraft } from '../domain/testing.js'
import type { TestRepository } from './ports.js'

export function catalog(store: TestRepository) {
  return {
    list: () => store.list(),
    async details(id: string) {
      return found((await store.list(id))[0])
    },
    async edit(user: Actor, id: string) {
      requireAdmin(user)
      return found(await store.load(id))
    },
    async save(user: Actor, data: TestDraft, id?: string) {
      requireAdmin(user)
      validateTest(data)
      return { id: await store.save(data, id) }
    },
    async archive(user: Actor, id: string) {
      requireAdmin(user)
      if (!(await store.archive(id))) throw new AppError('NOT_FOUND', 'Тест не найден')
    },
  }
}
