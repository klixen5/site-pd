import { DomainError } from '../../../shared/domain/DomainError.js'

export interface TestDraft {
  title: string
  description: string
  category: string
  passingScore: number
  questions: {
    text: string
    type: 'single' | 'multiple'
    options: { text: string; correct: boolean }[]
  }[]
}
export interface Snapshot extends Omit<TestDraft, 'questions'> {
  id: string
  questions: {
    id: string
    text: string
    type: 'single' | 'multiple'
    options: { id: string; text: string; correct: boolean }[]
  }[]
}
export interface Answer {
  questionId: string
  optionIds: string[]
}
export class InvalidTest extends DomainError {}
export function validateTest(test: TestDraft | Snapshot) {
  if (!test.questions.length) throw new InvalidTest('Добавьте вопросы')
  for (const q of test.questions) {
    const count = q.options.filter((o) => o.correct).length
    if (q.options.length < 2 || !count || (q.type === 'single' && count !== 1))
      throw new InvalidTest('Проверьте варианты и правильные ответы')
  }
}
export function publicTest(test: Snapshot) {
  const { questions, ...info } = test
  return {
    test: info,
    questions: questions.map(({ id, text, type, options }) => ({
      id,
      text,
      type,
      options: options.map(({ id, text }) => ({ id, text })),
    })),
  }
}
export function grade(test: Snapshot, answers: Answer[]) {
  validateTest(test)
  const selected = new Map(answers.map((a) => [a.questionId, a.optionIds]))
  if (selected.size !== answers.length) throw new InvalidTest('Вопрос указан дважды')
  const review = test.questions.map((q) => {
    const ids = selected.get(q.id) ?? []
    selected.delete(q.id)
    if (
      new Set(ids).size !== ids.length ||
      (q.type === 'single' && ids.length > 1) ||
      ids.some((id) => !q.options.some((o) => o.id === id))
    )
      throw new InvalidTest('Недопустимый вариант ответа')
    return { ...q, selected: ids, right: q.options.every((o) => o.correct === ids.includes(o.id)) }
  })
  if (selected.size) throw new InvalidTest('Неизвестный вопрос')
  const correctAnswers = review.filter((q) => q.right).length
  const totalQuestions = review.length
  return {
    review,
    correctAnswers,
    totalQuestions,
    score: Math.round((100 * correctAnswers) / totalQuestions),
    passed: 100 * correctAnswers >= test.passingScore * totalQuestions,
  }
}
