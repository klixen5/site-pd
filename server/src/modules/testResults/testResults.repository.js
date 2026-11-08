import { pool } from '../../db/pool.js'

export function selectUserResults(userId) {
  return pool.query(
      `SELECT id, user_id, test_id, score, passed, completed_at, time_spent
       FROM test_results
       WHERE user_id = $1
       ORDER BY completed_at DESC`,
      [userId]
    )
}

export function insertResult(userId, testId, score, passed, timeSpent) {
  return pool.query(
      `INSERT INTO test_results (user_id, test_id, score, passed, time_spent)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, user_id, test_id, score, passed, completed_at, time_spent`,
      [userId, testId, score, passed, timeSpent]
    )
}

export function selectUserStats(userId) {
  return pool.query(
      `SELECT
         COUNT(*)::int AS total_tests,
         COALESCE(SUM(CASE WHEN passed THEN 1 ELSE 0 END), 0)::int AS passed_tests,
         COALESCE(AVG(score), 0)::float AS avg_score,
         COALESCE(SUM(time_spent), 0)::int AS total_time_spent
       FROM test_results
       WHERE user_id = $1`,
      [userId]
    )
}
