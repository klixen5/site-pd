import { getAbout } from '../../api/about'
import { useState, useEffect } from 'react'

export function useContacts() {
  const [about, setAbout] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAbout()
      .then(res => res.json())
      .then(data => {
        setAbout(data)
        setLoading(false)
      })
      .catch(() => {
        setAbout({
          title: 'Отдел охраны труда',
          description: 'Обеспечение безопасности и охраны здоровья работников предприятия',
          contacts: {
            phone: '+7 (XXX) XXX-XX-XX',
            email: 'ohrana@enterprise.ru',
            address: 'ул. Примерная, д. 1, каб. 101'
          }
        })
        setLoading(false)
      })
  }, [])

  return { about, loading }
}
