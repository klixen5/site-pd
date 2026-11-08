import { selectUserResults, insertResult, selectUserStats } from './testResults.repository.js'
import { getTestMetaById } from '../tests/tests.repository.js'

export async function getUserResults(req, res) {
  const userId = Number(req.params.userId)
  if (!Number.isFinite(userId)) {
    return res.status(400).json({ error: 'Некорректный userId' })
  }

  try {
    const rows = await selectUserResults(userId)

    const resultsWithTestInfo = []
    for (const r of rows.rows) {
      const test = await getTestMetaById(Number(r.test_id))
      resultsWithTestInfo.push({
        id: Number(r.id),
        userId: Number(r.user_id),
        testId: Number(r.test_id),
        score: Number(r.score),
        passed: Boolean(r.passed),
        completedAt: r.completed_at,
        timeSpent: Number(r.time_spent),
        test: test || null
      })
    }

    res.json({ results: resultsWithTestInfo })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function saveResult(req, res) {
  const userId = Number(req.body?.userId)
  const testId = Number(req.body?.testId)
  const score = Number(req.body?.score)
  const timeSpent = Number(req.body?.timeSpent)

  if (![userId, testId, score, timeSpent].every(Number.isFinite)) {
    return res.status(400).json({ error: 'Некорректные данные' })
  }

  const test = await getTestMetaById(testId)
  if (!test) {
    return res.status(404).json({ error: 'Тест не найден' })
  }

  const passed = score >= test.passingScore

  try {
    const inserted = await insertResult(userId, testId, score, passed, timeSpent)

    const r = inserted.rows[0]
    res.json({
      message: 'Результат сохранен',
      result: {
        id: Number(r.id),
        userId: Number(r.user_id),
        testId: Number(r.test_id),
        score: Number(r.score),
        passed: Boolean(r.passed),
        completedAt: r.completed_at,
        timeSpent: Number(r.time_spent),
        test
      }
    })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function getUserStats(req, res) {
  const userId = Number(req.params.userId)
  if (!Number.isFinite(userId)) {
    return res.status(400).json({ error: 'Некорректный userId' })
  }

  try {
    const agg = await selectUserStats(userId)

    const row = agg.rows[0]
    const totalTests = Number(row.total_tests)
    const passedTests = Number(row.passed_tests)
    const failedTests = totalTests - passedTests
    const averageScore = totalTests > 0 ? Math.round(Number(row.avg_score)) : 0
    const passRate = totalTests > 0 ? Math.round((passedTests / totalTests) * 100) : 0

    res.json({
      stats: {
        totalTests,
        passedTests,
        failedTests,
        averageScore,
        passRate,
        totalTimeSpent: Number(row.total_time_spent)
      }
    })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}
