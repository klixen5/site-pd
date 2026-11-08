import { validateQuestions } from './lib/validateQuestions'
import { makeQuestion } from './lib/makeQuestion'
import { getTests, createTest, deleteTest as deleteTestRequest } from '../../api/tests'
import { getDocuments, createDocument, deleteDocument } from '../../api/documents'
import { getTrainings, createTraining, deleteTraining } from '../../api/trainings'
import { useState, useEffect } from 'react'

export function useAdmin() {
  const [tab, setTab] = useState('tests')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [tests, setTests] = useState([])
  const [documents, setDocuments] = useState([])
  const [trainings, setTrainings] = useState([])

  const [testForm, setTestForm] = useState({
    title: '',
    description: '',
    category: '',
    passingScore: 70,
    timeLimit: 30
  })

  const [questionsCount, setQuestionsCount] = useState(2)
  const [questions, setQuestions] = useState([makeQuestion(0), makeQuestion(1)])

  const [docForm, setDocForm] = useState({
    title: '',
    category: '',
    doc_date: new Date().toISOString().slice(0, 10),
    file: null
  })

  const [trainForm, setTrainForm] = useState({
    name: '',
    description: '',
    frequency: ''
  })

  const loadLists = async () => {
    try {
      const [t, d, tr] = await Promise.all([
        getTests().then(r => r.json()),
        getDocuments().then(r => r.json()),
        getTrainings().then(r => r.json())
      ])
      setTests(t.tests || [])
      setDocuments(d.documents || [])
      setTrainings(tr.types || [])
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    loadLists()
  }, [])

  const showOk = msg => {
    setMessage(msg)
    setError('')
    setTimeout(() => setMessage(''), 4000)
  }

  const setCountAndResize = value => {
    const nextCount = Math.max(1, Math.min(200, Number(value) || 1))
    setQuestionsCount(nextCount)
    setQuestions(prev => {
      const next = prev.slice(0, nextCount)
      while (next.length < nextCount) next.push(makeQuestion(next.length))
      return next.map((q, idx) => ({ ...q, id: idx + 1 }))
    })
  }

  const updateQuestion = (idx, patch) => {
    setQuestions(prev => prev.map((q, i) => (i === idx ? { ...q, ...patch, id: i + 1 } : q)))
  }

  const addOption = idx => {
    setQuestions(prev =>
      prev.map((q, i) => {
        if (i !== idx) return q
        const nextOptions = [...(q.options || []), `Вариант ${String.fromCharCode(65 + (q.options?.length || 0))}`]
        return { ...q, options: nextOptions }
      })
    )
  }

  const removeOption = (qIdx, optIdx) => {
    setQuestions(prev =>
      prev.map((q, i) => {
        if (i !== qIdx) return q
        const opts = [...(q.options || [])]
        opts.splice(optIdx, 1)

        let nextCorrect = q.correctAnswer
        if (q.type === 'single') {
          const ca = Number(nextCorrect)
          if (!Number.isFinite(ca)) nextCorrect = 0
          else if (ca === optIdx) nextCorrect = 0
          else if (ca > optIdx) nextCorrect = ca - 1
        } else if (q.type === 'multiple') {
          const arr = Array.isArray(nextCorrect) ? nextCorrect : []
          nextCorrect = arr
            .filter(v => Number.isFinite(Number(v)))
            .map(v => Number(v))
            .filter(v => v !== optIdx)
            .map(v => (v > optIdx ? v - 1 : v))
        }

        return { ...q, options: opts, correctAnswer: nextCorrect }
      })
    )
  }

  const toggleMultipleCorrect = (qIdx, optIdx) => {
    setQuestions(prev =>
      prev.map((q, i) => {
        if (i !== qIdx) return q
        const cur = Array.isArray(q.correctAnswer) ? q.correctAnswer.map(Number).filter(Number.isFinite) : []
        const has = cur.includes(optIdx)
        const next = has ? cur.filter(v => v !== optIdx) : [...cur, optIdx].sort((a, b) => a - b)
        return { ...q, correctAnswer: next }
      })
    )
  }

  const submitTest = async e => {
    e.preventDefault()
    setError('')
    const vErr = validateQuestions(questions)
    if (vErr) {
      setError(vErr)
      return
    }
    const res = await createTest({
        title: testForm.title,
        description: testForm.description,
        category: testForm.category,
        passingScore: Number(testForm.passingScore),
        timeLimit: Number(testForm.timeLimit),
        questions
      })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      setError(data.error || 'Ошибка сохранения теста')
      return
    }
    showOk('Тест добавлен')
    setTestForm({
      title: '',
      description: '',
      category: '',
      passingScore: 70,
      timeLimit: 30
    })
    setCountAndResize(2)
    loadLists()
  }

  const deleteTest = async id => {
    if (!window.confirm('Удалить тест и связанные результаты?')) return
    const res = await deleteTestRequest(id)
    if (res.ok) {
      showOk('Тест удалён')
      loadLists()
    } else {
      const data = await res.json().catch(() => ({}))
      setError(data.error || 'Не удалось удалить')
    }
  }

  const submitDoc = async e => {
    e.preventDefault()
    setError('')
    const fd = new FormData()
    fd.append('title', docForm.title)
    fd.append('category', docForm.category)
    fd.append('doc_date', docForm.doc_date)
    if (docForm.file) fd.append('file', docForm.file)
    const res = await createDocument(fd)
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      setError(data.error || 'Ошибка загрузки')
      return
    }
    showOk('Документ добавлен')
    setDocForm({
      title: '',
      category: '',
      doc_date: new Date().toISOString().slice(0, 10),
      file: null
    })
    loadLists()
  }

  const deleteDoc = async id => {
    if (!window.confirm('Удалить документ?')) return
    const res = await deleteDocument(id)
    if (res.ok) {
      showOk('Документ удалён')
      loadLists()
    } else {
      const data = await res.json().catch(() => ({}))
      setError(data.error || 'Ошибка')
    }
  }

  const submitTrain = async e => {
    e.preventDefault()
    setError('')
    const res = await createTraining(trainForm)
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      setError(data.error || 'Ошибка')
      return
    }
    showOk('Запись об обучении добавлена')
    setTrainForm({ name: '', description: '', frequency: '' })
    loadLists()
  }

  const deleteTrain = async id => {
    if (!window.confirm('Удалить запись?')) return
    const res = await deleteTraining(id)
    if (res.ok) {
      showOk('Удалено')
      loadLists()
    } else {
      const data = await res.json().catch(() => ({}))
      setError(data.error || 'Ошибка')
    }
  }

  return {
    tab,
    setTab,
    message,
    error,
    tests,
    documents,
    trainings,
    testForm,
    setTestForm,
    questionsCount,
    questions,
    docForm,
    setDocForm,
    trainForm,
    setTrainForm,
    setCountAndResize,
    updateQuestion,
    addOption,
    removeOption,
    toggleMultipleCorrect,
    submitTest,
    deleteTest,
    submitDoc,
    deleteDoc,
    submitTrain,
    deleteTrain
  }
}
