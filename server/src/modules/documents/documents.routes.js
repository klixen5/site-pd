import { Router } from 'express'
import { getDocuments, downloadDocument, createDocument, deleteDocument } from './documents.handlers.js'
import { requireAdmin } from '../../middleware/requireAdmin.js'
import { upload } from './documents.upload.js'

const router = Router()

router.get("/api/documents", getDocuments)
router.get("/api/documents/:id/download", downloadDocument)
router.post("/api/admin/documents", requireAdmin, upload.single('file'), createDocument)
router.delete("/api/admin/documents/:id", requireAdmin, deleteDocument)

export default router
