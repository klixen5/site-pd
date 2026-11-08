import { Router } from 'express'
import { getTests, getTestQuestions, checkTest, createTest, deleteTest } from './tests.handlers.js'
import { requireAdmin } from '../../middleware/requireAdmin.js'

const router = Router()

router.get("/api/tests", getTests)
router.get("/api/test-questions/:testId", getTestQuestions)
router.post("/api/test-check/:testId", checkTest)
router.post("/api/admin/tests", requireAdmin, createTest)
router.delete("/api/admin/tests/:id", requireAdmin, deleteTest)

export default router
