import { getTrainings } from '../../api/trainings'
import { useState, useEffect } from 'react'

export function useTraining() {
  const [types, setTypes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getTrainings()
      .then(res => res.json())
      .then(data => {
        setTypes(data.types || [])
        setLoading(false)
      })
      .catch(() => {
        setTypes([
          { id: 1, name: 'Вводный инструктаж', description: 'Проводится при приеме на работу', frequency: 'Один раз при приеме' },
          { id: 2, name: 'Первичный инструктаж', description: 'На рабочем месте перед началом работы', frequency: 'При приеме на работу' },
        ])
        setLoading(false)
      })
  }, [])

  return { types, loading }
}
