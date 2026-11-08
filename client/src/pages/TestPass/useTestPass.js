import { getTests, getTestQuestions, checkTest, saveTestResult } from '../../api/tests'
import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

export function useTestPass() {
  const { testId } = useParams()
  const navigate = useNavigate()

  const [test, setTest] = useState(null)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [results, setResults] = useState(null)
  const [timeLeft, setTimeLeft] = useState(null)
  const [startTime] = useState(() => Date.now())

  const submitLockRef = useRef(false)
  const handleSubmitRef = useRef(async () => {})
  const answersRef = useRef({})

  useEffect(() => {
    answersRef.current = answers
  }, [answers])

  useEffect(() => {
    submitLockRef.current = false
  }, [testId])

  const fetchTestQuestions = async () => {
    setLoading(true)
    setTimeLeft(null)
    setAnswers({})
    setCurrentQuestion(0)
    try {
      const testsResponse = await getTests()

      if (testsResponse.ok) {
        const testsData = await testsResponse.json()
        const tid = Number(testId)
        const currentTest = testsData.tests.find(t => Number(t.id) === tid)
        setTest(currentTest)
        const mins = Number(currentTest?.timeLimit)
        const seconds = Number.isFinite(mins) && mins > 0 ? Math.floor(mins * 60) : 30 * 60
        setTimeLeft(seconds)
      }

      const questionsResponse = await getTestQuestions(testId)

      if (questionsResponse.ok) {
        const questionsData = await questionsResponse.json()
        const list = Array.isArray(questionsData.questions) ? questionsData.questions : []
        setQuestions(list)
      }
    } catch (error) {
      console.error('Ошибка загрузки вопросов:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTestQuestions()
  }, [testId])

  const handleSubmit = useCallback(async () => {
    if (submitLockRef.current) return
    submitLockRef.current = true
    setSubmitting(true)

    try {
      const timeSpent = Math.max(1, Math.round((Date.now() - startTime) / 60000))
      const payload = { answers: answersRef.current }

      const response = await checkTest(testId, payload)

      if (response.ok) {
        const resultsData = await response.json()
        setResults(resultsData)
        setShowResults(true)

        const userData = JSON.parse(localStorage.getItem('user') || '{}')
        await saveTestResult({
            userId: userData.id,
            testId: Number(testId),
            score: resultsData.score,
            timeSpent
          })
      } else {
        submitLockRef.current = false
      }
    } catch (error) {
      console.error('Ошибка отправки ответов:', error)
      submitLockRef.current = false
    } finally {
      setSubmitting(false)
    }
  }, [testId, startTime])

  useEffect(() => {
    handleSubmitRef.current = handleSubmit
  }, [handleSubmit])

  useEffect(() => {
    if (loading || showResults || submitting || timeLeft === null || timeLeft <= 0) {
      return undefined
    }

    const id = setInterval(() => {
      setTimeLeft(prev => {
        if (prev === null || prev <= 0) return prev
        if (prev <= 1) {
          handleSubmitRef.current()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(id)
  }, [loading, showResults, submitting, timeLeft === null, testId])

  const handleAnswerChange = (questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }))
  }

  const handleMultipleChoiceChange = (questionId, optionIndex, isChecked) => {
    setAnswers(prev => {
      const currentAnswers = prev[questionId] || []
      if (isChecked) {
        return {
          ...prev,
          [questionId]: [...currentAnswers, optionIndex]
        }
      } else {
        return {
          ...prev,
          [questionId]: currentAnswers.filter(idx => idx !== optionIndex)
        }
      }
    })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleExitTest = () => {
    if (window.confirm('Вы уверены, что хотите прервать прохождение теста?')) {
      navigate('/tests')
    }
  }

  const formatTime = (seconds) => {
    if (seconds == null || !Number.isFinite(seconds) || seconds < 0) {
      return '—:—'
    }
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes}:${secs.toString().padStart(2, '0')}`
  }

  const getProgress = () => {
    if (!questions.length) return 0
    const answered = Object.keys(answers).length
    return Math.round((answered / questions.length) * 100)
  }

  return {
    navigate,
    test,
    questions,
    answers,
    currentQuestion,
    setCurrentQuestion,
    loading,
    submitting,
    showResults,
    results,
    timeLeft,
    startTime,
    handleSubmit,
    handleAnswerChange,
    handleMultipleChoiceChange,
    handleNext,
    handlePrevious,
    handleExitTest,
    formatTime,
    getProgress
  }
}
