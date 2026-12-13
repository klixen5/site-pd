import type { Actor } from '../../../shared/domain/Actor.js'
import { AppError } from '../../../shared/application/AppError.js'
import { found } from '../../../shared/application/found.js'
import { grade, publicTest, type Answer } from '../domain/testing.js'
import type { Attempt, AttemptRepository } from './ports.js'

function present(a: Attempt) {
  return { id: a.id, startedAt: a.startedAt, completedAt: a.completedAt, ...publicTest(a.snapshot) }
}
export function review(a: Attempt) {
  if (!a.answers) throw new AppError('CONFLICT', 'Тест ещё не завершён')
  const { id: testId, title, passingScore } = a.snapshot
  return {
    attemptId: a.id,
    testId,
    title,
    passingScore,
    completedAt: a.completedAt,
    ...grade(a.snapshot, a.answers),
  }
}
export function attempts(store: AttemptRepository) {
  return {
    async start(user: Actor, id: string) {
      return present(found(await store.start(user.id, id)))
    },
    async attempt(user: Actor, id: string) {
      return present(found(await store.find(user.id, id)))
    },
    async submit(user: Actor, id: string, answers: Answer[]) {
      const completed = await store.finish(user.id, id, answers, (row) => {
        const a = found(row)
        if (a.completedAt) throw new AppError('CONFLICT', 'Попытка уже завершена')
        return grade(a.snapshot, answers)
      })
      return review(completed)
    },
  }
}
