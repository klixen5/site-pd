import { pool } from '../../../shared/infrastructure/pool.js'
import type { Result, ResultRepository } from '../application/ports.js'

export const results: ResultRepository = {
  async history(uid) {
    return (
      await pool.query<Result>(
        `SELECT r.attempt_id AS "attemptId",r.test_id AS "testId",coalesce(a.snapshot->>'title',t.title) AS title,
 r.score,r.passed,r.completed_at AS "completedAt" FROM test_results r JOIN tests t ON t.id=r.test_id LEFT JOIN attempts a ON a.id=r.attempt_id
 WHERE r.user_id=$1 ORDER BY r.completed_at DESC`,
        [uid],
      )
    ).rows
  },
}
