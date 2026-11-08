import { pool } from '../../db/pool.js'

export function selectDocuments() {
  return pool.query(
      `SELECT id, title, category, doc_date::text AS date, file_path AS "filePath", original_filename AS "originalFilename"
       FROM documents ORDER BY id`
    )
}

export function selectDocumentFile(id) {
  return pool.query(
      'SELECT file_path, original_filename FROM documents WHERE id = $1',
      [id]
    )
}

export function insertDocument(title, category, docDate, rel, orig) {
  return pool.query(
      `INSERT INTO documents (title, category, doc_date, file_path, original_filename)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, title, category, doc_date::text AS date, file_path AS "filePath", original_filename AS "originalFilename"`,
      [title, category, docDate, rel, orig]
    )
}

export function selectDocumentPath(id) {
  return pool.query('SELECT file_path FROM documents WHERE id = $1', [id])
}

export function removeDocument(id) {
  return pool.query('DELETE FROM documents WHERE id = $1', [id])
}
