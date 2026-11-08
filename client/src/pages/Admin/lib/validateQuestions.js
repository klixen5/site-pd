export const validateQuestions = qs => {
  if (!Array.isArray(qs) || qs.length === 0) return 'Добавьте хотя бы один вопрос'
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i]
    const title = String(q.question || '').trim()
    if (!title) return `Вопрос ${i + 1}: заполните текст вопроса`
    const type = q.type
    if (type !== 'single' && type !== 'multiple') return `Вопрос ${i + 1}: неизвестный тип`
    const opts = Array.isArray(q.options) ? q.options.map(v => String(v || '').trim()).filter(Boolean) : []
    if (opts.length < 2) return `Вопрос ${i + 1}: нужно минимум 2 варианта ответа`
    if (type === 'single') {
      const ca = Number(q.correctAnswer)
      if (!Number.isInteger(ca) || ca < 0 || ca >= opts.length) return `Вопрос ${i + 1}: выберите правильный ответ`
    }
    if (type === 'multiple') {
      const ca = Array.isArray(q.correctAnswer) ? q.correctAnswer.map(Number).filter(Number.isFinite) : []
      const uniq = Array.from(new Set(ca))
      const ok = uniq.length > 0 && uniq.every(v => Number.isInteger(v) && v >= 0 && v < opts.length)
      if (!ok) return `Вопрос ${i + 1}: отметьте хотя бы один правильный вариант`
    }
  }
  return null
}
