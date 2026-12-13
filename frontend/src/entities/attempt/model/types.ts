export interface Question {
  id: string
  text: string
  type: 'single' | 'multiple'
  options: { id: string; text: string }[]
}
export interface Attempt {
  id: string
  startedAt: string
  test: { id: string; title: string; description: string; category: string; passingScore: number }
  questions: Question[]
  completedAt: string | null
}

export interface Answer {
  questionId: string
  optionIds: string[]
}
