import { pool } from '../../db/pool.js'
import { rowToTestMeta } from './tests.mappers.js'

export function selectTests() {
  return pool.query(
      `SELECT id, title, description, category, questions_count, passing_score, time_limit_minutes
       FROM tests ORDER BY id`
    )
}

export function selectTestQuestions(testId) {
  return pool.query('SELECT questions_json FROM tests WHERE id = $1', [testId])
}

export function selectTestForCheck(testId) {
  return pool.query(
      'SELECT passing_score, questions_json FROM tests WHERE id = $1',
      [testId]
    )
}

export function selectTestMeta(testId) {
  return pool.query(
    `SELECT id, title, description, category, questions_count, passing_score, time_limit_minutes
     FROM tests WHERE id = $1`,
    [testId]
  )
}

export function insertTest(title, description, category, normalized, ps, tl) {
  return pool.query(
      `INSERT INTO tests (title, description, category, questions_count, passing_score, time_limit_minutes, questions_json)
       VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb)
       RETURNING id, title, description, category, questions_count, passing_score, time_limit_minutes`,
      [
        title,
        description || '',
        category || '',
        normalized.length,
        Number.isFinite(ps) ? ps : 70,
        Number.isFinite(tl) ? tl : 30,
        JSON.stringify(normalized)
      ]
    )
}

export function removeTest(id) {
  return pool.query('DELETE FROM tests WHERE id = $1', [id])
}

export async function getTestMetaById(testId) {
  const r = await selectTestMeta(testId)
  if (r.rowCount === 0) return null
  return rowToTestMeta(r.rows[0])
}
