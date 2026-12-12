import {
  grade,
  publicTest,
  validateTest,
  type Answer,
  type Snapshot,
  type TestDraft,
} from '../domain/testing.js'
import { requireAdmin } from './identity.js'
import type { User } from '../domain/user.js'
import { AppError } from './AppError.js'

export interface Attempt {
  id: string
  snapshot: Snapshot
  startedAt: Date
  completedAt: Date | null
  answers: Answer[] | null
}
export interface Summary {
  id: string
  title: string
  category: string
  description: string
  passingScore: number
  questionsCount: number
}
export interface Result {
  attemptId: string | null
  title: string
  testId: string
  score: number
  passed: boolean
  completedAt: Date
}
export interface LearningStore {
  list(id?: string): Promise<Summary[]>
  load(id: string): Promise<Snapshot | undefined>
  save(data: TestDraft, id?: string): Promise<string>
  archive(id: string): Promise<boolean>
  start(userId: string, testId: string): Promise<Attempt | undefined>
  find(userId: string, id: string): Promise<Attempt | undefined>
  finish(
    userId: string,
    id: string,
    answers: Answer[],
    evaluate: (attempt?: Attempt) => { score: number; passed: boolean },
  ): Promise<Attempt>
  history(userId: string): Promise<Result[]>
}
export function found<T>(value: T | undefined | null): T {
  if (value == null) throw new AppError('NOT_FOUND', 'Запись не найдена')
  return value
}
function present(a: Attempt) {
  return { id: a.id, startedAt: a.startedAt, completedAt: a.completedAt, ...publicTest(a.snapshot) }
}
function result(a: Attempt) {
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
export function learning(store: LearningStore) {
  return {
    list: () => store.list(),
    async details(id: string) {
      return found((await store.list(id))[0])
    },
    async edit(user: User, id: string) {
      requireAdmin(user)
      return found(await store.load(id))
    },
    async save(user: User, data: TestDraft, id?: string) {
      requireAdmin(user)
      validateTest(data)
      return { id: await store.save(data, id) }
    },
    async archive(user: User, id: string) {
      requireAdmin(user)
      if (!(await store.archive(id))) throw new AppError('NOT_FOUND', 'Тест не найден')
    },
    async start(user: User, id: string) {
      return present(found(await store.start(user.id, id)))
    },
    async attempt(user: User, id: string) {
      return present(found(await store.find(user.id, id)))
    },
    async submit(user: User, id: string, answers: Answer[]) {
      const completed = await store.finish(user.id, id, answers, (row) => {
        const a = found(row)
        if (a.completedAt) throw new AppError('CONFLICT', 'Попытка уже завершена')
        return grade(a.snapshot, answers)
      })
      return result(completed)
    },
    async result(user: User, id: string) {
      const record = result(found(await store.find(user.id, id)))
      return { ...record, canRetry: (await store.list(record.testId)).length > 0 }
    },
    history: (user: User) => store.history(user.id),
  }
}
