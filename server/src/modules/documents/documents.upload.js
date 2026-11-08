import fs from 'fs'
import multer from 'multer'
import { docUploadDir } from '../../config/paths.js'

if (!fs.existsSync(docUploadDir)) {
  fs.mkdirSync(docUploadDir, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, docUploadDir),
  filename: (_req, file, cb) => {
    const safe = `${Date.now()}-${String(file.originalname).replace(/[^a-zA-Z0-9._-]/g, '_')}`
    cb(null, safe)
  }
})
export const upload = multer({ storage, limits: { fileSize: 25 * 1024 * 1024 } })
