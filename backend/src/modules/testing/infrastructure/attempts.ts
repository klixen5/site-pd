import { pool } from '../../../shared/infrastructure/pool.js'
import { transaction } from '../../../shared/infrastructure/transaction.js'
import type { Snapshot } from '../domain/testing.js'
import { snapshotSql } from './snapshot.js'
import { validateTest } from '../domain/testing.js'
import type { Attempt, AttemptRepository } from '../application/ports.js'

const fields = 'id,snapshot,started_at AS "startedAt",completed_at AS "completedAt",answers'

export const attempts: AttemptRepository = {
  start(uid, id) {
    return transaction(async (db) => {
      const test = (await db.query<Snapshot>(snapshotSql, [id])).rows[0]
      if (!test) return
      validateTest(test)
      return (
        await db.query<Attempt>(
          `INSERT INTO attempts(user_id,test_id,snapshot) VALUES($1,$2,$3)
 ON CONFLICT(user_id,test_id) WHERE completed_at IS NULL DO UPDATE SET test_id=excluded.test_id RETURNING ${fields}`,
          [uid, id, test],
        )
      ).rows[0]
    })
  },
  async find(uid, id) {
    return (
      await pool.query<Attempt>(`SELECT ${fields} FROM attempts WHERE user_id=$1 AND id=$2`, [
        uid,
        id,
      ])
    ).rows[0]
  },
  finish(uid, id, answers, evaluate) {
    return transaction(async (db) => {
      const row = (
        await db.query<Attempt>(
          `SELECT ${fields} FROM attempts WHERE user_id=$1 AND id=$2 FOR UPDATE`,
          [uid, id],
        )
      ).rows[0]
      const { score, passed } = evaluate(row)
      const completed = await db.query<Attempt>(
        `UPDATE attempts SET answers=$1,completed_at=now() WHERE id=$2 RETURNING ${fields}`,
        [JSON.stringify(answers), id],
      )
      await db.query(
        `INSERT INTO test_results(user_id,test_id,attempt_id,score,passed,time_spent_seconds)
 SELECT user_id,test_id,id,$1,$2,greatest(0,extract(epoch from completed_at-started_at)::int) FROM attempts WHERE id=$3`,
        [score, passed, id],
      )
      return completed.rows[0]
    })
  },
}
