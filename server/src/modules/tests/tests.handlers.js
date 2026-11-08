import { selectTests, selectTestQuestions, selectTestForCheck, insertTest, removeTest } from './tests.repository.js'
import { rowToTestMeta } from './tests.mappers.js'

export async function getTests(_req, res) {
  try {
    const r = await selectTests()
    res.json({ tests: r.rows.map(rowToTestMeta) })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function getTestQuestions(req, res) {
  const testId = parseInt(req.params.testId, 10)
  try {
    const r = await selectTestQuestions(testId)
    if (r.rowCount === 0) {
      return res.status(404).json({ error: 'Вопросы для теста не найдены' })
    }
    const questions = r.rows[0].questions_json
    const arr = Array.isArray(questions) ? questions : []
    const shuffledQuestions = [...arr].sort(() => Math.random() - 0.5)
    res.json({ questions: shuffledQuestions })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function checkTest(req, res) {
  const testId = parseInt(req.params.testId, 10)
  const { answers } = req.body || {}

  try {
    const t = await selectTestForCheck(testId)
    if (t.rowCount === 0) {
      return res.status(404).json({ error: 'Тест не найден' })
    }

    const questions = t.rows[0].questions_json || []
    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(404).json({ error: 'Тест не найден' })
    }

    const passingScore = Number(t.rows[0].passing_score)
    let correctCount = 0
    const results = []

    questions.forEach(question => {
      const userAnswer = answers[question.id]
      const correctAnswer = question.correctAnswer

      let isCorrect = false

      if (question.type === 'single') {
        isCorrect = userAnswer === correctAnswer
      } else if (question.type === 'multiple') {
        if (Array.isArray(userAnswer) && Array.isArray(correctAnswer)) {
          isCorrect =
            userAnswer.length === correctAnswer.length &&
            userAnswer.every(a => correctAnswer.includes(a))
        }
      }

      if (isCorrect) correctCount++

      results.push({
        questionId: question.id,
        question: question.question,
        userAnswer,
        correctAnswer,
        isCorrect
      })
    })

    const score = Math.round((correctCount / questions.length) * 100)
    const passed = score >= passingScore

    res.json({
      score,
      passed,
      correctCount,
      totalQuestions: questions.length,
      results,
      passingScore
    })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function createTest(req, res) {
  const { title, description, category, passingScore, timeLimit, questions } = req.body || {}
  if (!title || !Array.isArray(questions) || questions.length === 0) {
    return res.status(400).json({ error: 'Укажите название и хотя бы один вопрос' })
  }

  const normalized = questions.map((q, i) => ({ ...q, id: i + 1 }))
  for (let i = 0; i < normalized.length; i++) {
    const q = normalized[i] || {}
    const qTitle = String(q.question || '').trim()
    if (!qTitle) return res.status(400).json({ error: `Вопрос ${i + 1}: заполните текст` })
    const type = q.type
    if (type !== 'single' && type !== 'multiple') {
      return res.status(400).json({ error: `Вопрос ${i + 1}: неверный тип` })
    }
    const opts = Array.isArray(q.options) ? q.options.map(v => String(v || '').trim()).filter(Boolean) : []
    if (opts.length < 2) return res.status(400).json({ error: `Вопрос ${i + 1}: минимум 2 варианта` })
    if (type === 'single') {
      const ca = Number(q.correctAnswer)
      if (!Number.isInteger(ca) || ca < 0 || ca >= opts.length) {
        return res.status(400).json({ error: `Вопрос ${i + 1}: выберите правильный ответ` })
      }
    }
    if (type === 'multiple') {
      const ca = Array.isArray(q.correctAnswer) ? q.correctAnswer.map(Number).filter(Number.isFinite) : []
      const uniq = Array.from(new Set(ca))
      const ok = uniq.length > 0 && uniq.every(v => Number.isInteger(v) && v >= 0 && v < opts.length)
      if (!ok) return res.status(400).json({ error: `Вопрос ${i + 1}: отметьте правильные ответы` })
    }
  }
  const ps = Number(passingScore)
  const tl = Number(timeLimit)

  try {
    const ins = await insertTest(title, description, category, normalized, ps, tl)
    res.json({ test: rowToTestMeta(ins.rows[0]) })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function deleteTest(req, res) {
  const id = Number(req.params.id)
  try {
    await removeTest(id)
    res.json({ ok: true })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}
