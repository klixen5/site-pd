import type { Answer, Snapshot, TestDraft } from '../domain/testing.js'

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
export interface TestRepository {
  list(id?: string): Promise<Summary[]>
  load(id: string): Promise<Snapshot | undefined>
  save(data: TestDraft, id?: string): Promise<string>
  archive(id: string): Promise<boolean>
}

export interface AttemptRepository {
  start(userId: string, testId: string): Promise<Attempt | undefined>
  find(userId: string, id: string): Promise<Attempt | undefined>
  finish(
    userId: string,
    id: string,
    answers: Answer[],
    evaluate: (attempt?: Attempt) => { score: number; passed: boolean },
  ): Promise<Attempt>
}

export interface ResultRepository {
  history(userId: string): Promise<Result[]>
}
