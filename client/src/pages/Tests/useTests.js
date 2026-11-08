import { getTests, getTestResults } from '../../api/tests'
import { useState, useEffect } from 'react'

export function useTests() {
  const [tests, setTests] = useState([])
  const [userResults, setUserResults] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTests()
  }, [])

  const fetchTests = async () => {
    try {
      const testsResponse = await getTests()

      if (testsResponse.ok) {
        const testsData = await testsResponse.json()
        setTests(testsData.tests)
      }

      // Загрузка результатов пользователя
      const userData = JSON.parse(localStorage.getItem('user') || '{}')
      if (userData.id) {
        const resultsResponse = await getTestResults(userData.id)

        if (resultsResponse.ok) {
          const resultsData = await resultsResponse.json()
          setUserResults(resultsData.results)
        }
      }
    } catch (error) {
      console.error('Ошибка загрузки тестов:', error)
    } finally {
      setLoading(false)
    }
  }

  const getTestStatus = (testId) => {
    const results = userResults.filter(r => r.testId === testId)
    if (results.length === 0) return 'not_started'

    const lastResult = results[results.length - 1]
    return lastResult.passed ? 'passed' : 'failed'
  }

  const getBestScore = (testId) => {
    const results = userResults.filter(r => r.testId === testId)
    if (results.length === 0) return null

    return Math.max(...results.map(r => r.score))
  }

  const getAttemptsCount = (testId) => {
    return userResults.filter(r => r.testId === testId).length
  }

  return { tests, loading, getTestStatus, getBestScore, getAttemptsCount }
}
