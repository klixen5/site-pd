import type { PoolClient } from 'pg'
import type { Attempt, LearningStore, Summary, Result } from '../application/learning.js'
import type { Snapshot } from '../domain/testing.js'
import { validateTest } from '../domain/testing.js'
import { AppError } from '../application/AppError.js'
import { pool } from './pool.js'

export async function transaction<T>(run: (client: PoolClient) => Promise<T>) {
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    const value = await run(client)
    await client.query('COMMIT')
    return value
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}
const fields = 'id,snapshot,started_at AS "startedAt",completed_at AS "completedAt",answers'
const snapshotSql = `SELECT t.id,t.title,t.description,t.passing_score AS "passingScore",c.name AS category,
 COALESCE((SELECT jsonb_agg(jsonb_build_object('id',q.id::text,'text',q.text,'type',q.type,
 'options',COALESCE((SELECT jsonb_agg(jsonb_build_object('id',o.id::text,'text',o.text,'correct',o.is_correct) ORDER BY o.id)
 FROM question_options o WHERE o.question_id=q.id),'[]'::jsonb)) ORDER BY q.id)
 FROM questions q WHERE q.test_id=t.id),'[]'::jsonb) AS questions
 FROM tests t JOIN test_categories c ON c.id=t.category_id WHERE t.id=$1 AND NOT t.archived`
export const learningStore: LearningStore = {
  async list(id) {
    return (
      await pool.query<Summary>(
        `SELECT t.id,t.title,t.description,t.passing_score AS "passingScore",c.name AS category,
 count(q.id)::int AS "questionsCount" FROM tests t JOIN test_categories c ON c.id=t.category_id LEFT JOIN questions q ON q.test_id=t.id
 WHERE NOT t.archived AND ($1::bigint IS NULL OR t.id=$1) GROUP BY t.id,c.name ORDER BY t.id DESC`,
        [id ?? null],
      )
    ).rows
  },
  async load(id) {
    return (await pool.query<Snapshot>(snapshotSql, [id])).rows[0]
  },
  save(data, id) {
    return transaction(async (db) => {
      const category = await db.query<{ id: string }>(
        `INSERT INTO test_categories(name) VALUES($1) ON CONFLICT(name) DO UPDATE SET name=excluded.name RETURNING id`,
        [data.category],
      )
      const values = [data.title, data.description, data.passingScore, category.rows[0].id]
      const test = id
        ? await db.query<{ id: string }>(
            `UPDATE tests SET title=$1,description=$2,passing_score=$3,category_id=$4,updated_at=now() WHERE id=$5 AND NOT archived RETURNING id`,
            [...values, id],
          )
        : await db.query<{ id: string }>(
            `INSERT INTO tests(title,description,passing_score,category_id) VALUES($1,$2,$3,$4) RETURNING id`,
            values,
          )
      if (!test.rowCount) throw new AppError('NOT_FOUND', 'Тест не найден')
      const testId = test.rows[0].id
      if (id) await db.query('DELETE FROM questions WHERE test_id=$1', [id])
      for (const q of data.questions) {
        const question = await db.query<{ id: string }>(
          'INSERT INTO questions(test_id,text,type) VALUES($1,$2,$3) RETURNING id',
          [testId, q.text, q.type],
        )
        await db.query(
          `INSERT INTO question_options(question_id,text,is_correct)
 SELECT $1,text,correct FROM jsonb_to_recordset($2::jsonb) AS options(text text,correct boolean)`,
          [question.rows[0].id, JSON.stringify(q.options)],
        )
      }
      return testId
    })
  },
  async archive(id) {
    return !!(await pool.query('UPDATE tests SET archived=true WHERE id=$1 AND NOT archived', [id]))
      .rowCount
  },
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
