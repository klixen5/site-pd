import { getUserStats, getTestResults } from '../../api/tests'
import { useState, useEffect } from 'react'

export function useProfile() {
  const [user, setUser] = useState(null)
  const [stats, setStats] = useState(null)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('stats')
  const [noUser, setNoUser] = useState(false)

  useEffect(() => {
    const userData = localStorage.getItem('user')
    if (userData) {
      setUser(JSON.parse(userData))
    } else {
      setNoUser(true)
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (user) {
      fetchUserData()
    }
  }, [user])

  const fetchUserData = async () => {
    try {
      const statsResponse = await getUserStats(user.id)

      const resultsResponse = await getTestResults(user.id)

      if (statsResponse.ok) {
        const statsData = await statsResponse.json()
        setStats(statsData.stats)
      }

      if (resultsResponse.ok) {
        const resultsData = await resultsResponse.json()
        setResults(resultsData.results)
      }
    } catch (error) {
      console.error('Ошибка загрузки данных:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return { user, stats, results, loading, activeTab, setActiveTab, noUser, formatDate }
}
