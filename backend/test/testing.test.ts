import test from 'node:test'
import assert from 'node:assert/strict'
import {
  grade,
  publicTest,
  validateTest,
  InvalidTest,
  type Snapshot,
} from '../src/domain/testing.ts'
import { learning, type LearningStore } from '../src/application/learning.ts'
const question = {
  id: '1',
  type: 'multiple' as const,
  text: '?',
  options: ['1', '2', '3'].map((id) => ({ id, text: id, correct: id !== '3' })),
}
const quiz: Snapshot = {
  id: '1',
  title: 'Test',
  category: 'A',
  description: '',
  passingScore: 80,
  questions: [question],
}
const answer = (...optionIds: string[]) => ({ questionId: '1', optionIds })
test('public projection hides answer keys', () =>
  assert.ok(!JSON.stringify(publicTest(quiz)).includes('correct')))
test('exact set, arbitrary order', () => assert.equal(grade(quiz, [answer('2', '1')]).score, 100))
test('partial, extra or missing answers score zero', () => {
  for (const a of [[], [answer('1')], [answer('1', '2', '3')]])
    assert.equal(grade(quiz, a).score, 0)
})
test('reject invalid submissions', () => {
  for (const a of [
    [answer('7')],
    [answer('1', '1')],
    [answer(), answer()],
    [{ ...answer(), questionId: '8' }],
  ])
    assert.throws(() => grade(quiz, a), InvalidTest)
})
test('single choice requires a single key', () =>
  assert.throws(
    () => validateTest({ ...quiz, questions: [{ ...question, type: 'single' }] }),
    InvalidTest,
  ))
test('rounded display does not affect the threshold', () => {
  const questions = ['1', '2', '3'].map((id) => ({ ...question, id }))
  const result = grade(
    { ...quiz, passingScore: 67, questions },
    questions.slice(0, 2).map((q) => ({ ...answer('1', '2'), questionId: q.id })),
  )
  assert.equal(result.score, 67)
  assert.equal(result.passed, false)
})
test('non-admin cannot load answer keys or publish', async () => {
  const api = learning({} as LearningStore)
  const user = { id: '1', role: 'user' as const, email: '', name: '', createdAt: new Date() }
  await assert.rejects(api.edit(user, '1'), { code: 'FORBIDDEN' })
  await assert.rejects(api.save(user, quiz), { code: 'FORBIDDEN' })
})
