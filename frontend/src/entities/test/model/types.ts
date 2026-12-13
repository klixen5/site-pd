export interface Summary {
  id: string
  title: string
  description: string
  category: string
  passingScore: number
  questionsCount: number
}
export interface Draft {
  title: string
  description: string
  category: string
  passingScore: number
  questions: {
    type: 'single' | 'multiple'
    text: string
    options: { text: string; correct: boolean }[]
  }[]
}
