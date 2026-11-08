import { getDocuments } from '../../api/documents'
import { useState, useEffect } from 'react'

export function useDocuments() {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    getDocuments()
      .then(res => res.json())
      .then(data => {
        setDocuments(data.documents || [])
        setLoading(false)
      })
      .catch(() => {
        setDocuments([
          { id: 1, title: 'Положение о системе управления охраной труда', category: 'Политика', date: '2024-01-15' },
          { id: 2, title: 'Инструкция по пожарной безопасности', category: 'Инструкции', date: '2024-02-20' },
          { id: 3, title: 'Правила внутреннего трудового распорядка', category: 'Нормативы', date: '2024-01-10' },
        ])
        setLoading(false)
      })
  }, [])

  const categories = ['all', ...new Set(documents.map(d => d.category))]
  const filtered = filter === 'all'
    ? documents
    : documents.filter(d => d.category === filter)

  return { loading, filter, setFilter, categories, filtered }
}
