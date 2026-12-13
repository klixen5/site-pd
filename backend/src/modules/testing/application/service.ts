import type { Actor } from '../../../shared/domain/Actor.js'
import { found } from '../../../shared/application/found.js'
import { catalog } from './catalog.js'
import { attempts, review } from './attempts.js'
import type { TestRepository, AttemptRepository, ResultRepository } from './ports.js'

export function testingService(
  tests: TestRepository,
  attemptStore: AttemptRepository,
  results: ResultRepository,
) {
  return {
    ...catalog(tests),
    ...attempts(attemptStore),
    async result(user: Actor, id: string) {
      const record = review(found(await attemptStore.find(user.id, id)))
      return { ...record, canRetry: (await tests.list(record.testId)).length > 0 }
    },
    history: (user: Actor) => results.history(user.id),
  }
}

export type TestingService = ReturnType<typeof testingService>
