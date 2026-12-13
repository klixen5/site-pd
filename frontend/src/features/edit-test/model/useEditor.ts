import { useState, type SubmitEvent } from 'react'
import { useNavigate } from 'react-router'
import { testApi, type Draft } from '@/entities/test'
import { useAction } from '@/shared/ui/Async'

export type Question = Draft['questions'][number]
const newQuestion = (): Question => ({
  text: '',
  type: 'single',
  options: [
    { text: '', correct: true },
    { text: '', correct: false },
  ],
})
export function useEditor(id?: string, initial?: Draft) {
  const [questions, setQuestions] = useState(() => initial?.questions ?? [newQuestion()])
  const navigate = useNavigate()
  const { pending, error, run } = useAction()
  function save(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const data: Draft = {
      title: String(values.get('title')),
      category: String(values.get('category')),
      description: String(values.get('description')),
      passingScore: Number(values.get('score')),
      questions,
    }
    run(async () => {
      await testApi.save(data, id)
      navigate('/admin', { replace: true })
    })
  }
  return { questions, setQuestions, pending, error, save, newQuestion }
}
