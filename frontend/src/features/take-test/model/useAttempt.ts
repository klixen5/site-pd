import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { attemptApi, type Attempt } from '@/entities/attempt'
import { ApiError } from '@/shared/api'
import { useAction } from '@/shared/ui/Async'
import { restore, persist } from '../lib/storage'

export function useAttempt(attempt: Attempt) {
  const { id, questions } = attempt
  const key = 'attempt:' + id
  const [answers, setAnswers] = useState(() => restore(key))
  const [index, go] = useState(0)
  const [storageFailed, warn] = useState(false)
  const confirm = useRef<HTMLDialogElement>(null)
  const { pending, run, error } = useAction()
  const navigate = useNavigate()
  const current = questions[index]
  const selected = answers[current.id] ?? []
  const answered = questions.filter((q) => answers[q.id]?.length).length
  const single = current.type === 'single'
  function choose(optionId: string) {
    const ids = single
      ? [optionId]
      : selected.includes(optionId)
        ? selected.filter((v) => v !== optionId)
        : [...selected, optionId]
    const next = { ...answers, [current.id]: ids }
    setAnswers(next)
    if (!persist(key, next)) warn(true)
  }
  function finish() {
    confirm.current?.close()
    run(async () => {
      const submission = questions.map((q) => ({ questionId: q.id, optionIds: answers[q.id] ?? [] }))
      try {
        await attemptApi.submit(id, submission)
      } catch (e) {
        if (!(e instanceof ApiError && e.status === 409)) throw e
      }
      persist(key)
      navigate('/results/' + id, { replace: true })
    })
  }
  return {
    answers, index, go, storageFailed, confirm, pending, error,
    current, selected, answered, single, choose, finish,
  }
}
