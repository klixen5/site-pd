export interface Summary {
  id: string
  title: string
  description: string
  category: string
  passingScore: number
  questionsCount: number
}
export interface Question {
  id: string
  text: string
  type: 'single' | 'multiple'
  options: { id: string; text: string }[]
}
export interface Attempt {
  id: string
  test: Omit<Summary, 'questionsCount'>
  questions: Question[]
  completedAt: string | null
}
export interface HistoryItem {
  attemptId: string | null
  title: string
  score: number
  testId: string
  passed: boolean
  completedAt: string
}
export interface Result extends HistoryItem {
  canRetry: boolean
  correctAnswers: number
  totalQuestions: number
  passingScore: number
  review: (Omit<Question, 'options'> & {
    selected: string[]
    right: boolean
    options: { id: string; text: string; correct: boolean }[]
  })[]
}
export interface Draft {
  title: string
  description: string
  category: string
  passingScore: number
  questions: {
    type: Question['type']
    text: string
    options: { text: string; correct: boolean }[]
  }[]
}
