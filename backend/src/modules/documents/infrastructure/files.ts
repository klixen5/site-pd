import { realpath, readFile } from 'node:fs/promises'
import path from 'node:path'
import { pool } from '../../../shared/infrastructure/pool.js'
import type { Files, DocumentInfo } from '../application/documents.js'
export const files: Files = {
  async list() {
    return (
      await pool.query<
        DocumentInfo & { id: string }
      >(`SELECT d.id,d.title,d.original_filename AS filename,c.name AS category,c.section
 FROM documents d JOIN document_categories c ON d.category_id=c.id ORDER BY d.id DESC`)
    ).rows
  },
  async save(data, bytes) {
    const result = await pool.query<{ id: string }>(
      `WITH category AS (
 INSERT INTO document_categories(section,name) VALUES($1,$2) ON CONFLICT(section,name) DO UPDATE SET name=excluded.name RETURNING id)
 INSERT INTO documents(category_id,title,original_filename,content) SELECT id,$3,$4,$5 FROM category RETURNING id`,
      [data.section, data.category, data.title, data.filename, bytes],
    )
    return result.rows[0].id
  },
  async read(id) {
    const file = (
      await pool.query<{ filename: string; content: Buffer | null; file_path: string | null }>(
        'SELECT original_filename AS filename,content,file_path FROM documents WHERE id=$1',
        [id],
      )
    ).rows[0]
    if (!file) return
    if (file.content) return { filename: file.filename, bytes: file.content }
    if (!file.file_path) return
    const root = await realpath('../storage').catch(() => undefined)
    if (!root) return
    const target = await realpath(path.resolve(root, file.file_path)).catch(() => undefined)
    if (!target || !target.startsWith(root + path.sep)) return
    return { filename: file.filename, bytes: await readFile(target) }
  },
  async remove(id) {
    return !!(await pool.query('DELETE FROM documents WHERE id=$1', [id])).rowCount
  },
}
