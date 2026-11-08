import { selectDocuments, selectDocumentFile, insertDocument, selectDocumentPath, removeDocument } from './documents.repository.js'
import path from 'path'
import fs from 'fs'
import { uploadRoot } from '../../config/paths.js'

export async function getDocuments(_req, res) {
  try {
    const r = await selectDocuments()
    res.json({ documents: r.rows })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function downloadDocument(req, res) {
  const id = Number(req.params.id)
  try {
    const r = await selectDocumentFile(id)
    if (r.rowCount === 0 || !r.rows[0].file_path) {
      return res.status(404).json({ error: 'Файл не найден' })
    }
    const full = path.join(uploadRoot, r.rows[0].file_path)
    if (!fs.existsSync(full)) {
      return res.status(404).json({ error: 'Файл не найден' })
    }
    res.download(full, r.rows[0].original_filename || 'document')
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function createDocument(req, res) {
  const { title, category, doc_date: docDate } = req.body || {}
  if (!title || !category || !docDate) {
    return res.status(400).json({ error: 'Заполните название, категорию и дату' })
  }

  const rel = req.file ? `documents/${req.file.filename}` : null
  const orig = req.file ? req.file.originalname : null

  try {
    const ins = await insertDocument(title, category, docDate, rel, orig)
    res.json({ document: ins.rows[0] })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}

export async function deleteDocument(req, res) {
  const id = Number(req.params.id)
  try {
    const r = await selectDocumentPath(id)
    if (r.rowCount > 0 && r.rows[0].file_path) {
      const full = path.join(uploadRoot, r.rows[0].file_path)
      if (fs.existsSync(full)) fs.unlinkSync(full)
    }
    await removeDocument(id)
    res.json({ ok: true })
  } catch {
    res.status(500).json({ error: 'Ошибка сервера' })
  }
}
