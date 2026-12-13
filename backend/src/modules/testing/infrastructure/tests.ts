import { pool } from '../../../shared/infrastructure/pool.js'
import { transaction } from '../../../shared/infrastructure/transaction.js'
import type { Snapshot } from '../domain/testing.js'
import { snapshotSql } from './snapshot.js'
import type { Summary, TestRepository } from '../application/ports.js'
import { AppError } from '../../../shared/application/AppError.js'

export const tests: TestRepository = {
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
}
