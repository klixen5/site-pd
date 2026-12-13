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
  review: {
    id: string
    text: string
    type: 'single' | 'multiple'
    selected: string[]
    right: boolean
    options: { id: string; text: string; correct: boolean }[]
  }[]
}
