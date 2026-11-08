import { Router } from 'express'
import { getUserResults, saveResult, getUserStats } from './testResults.handlers.js'

const router = Router()

router.get("/api/test-results/:userId", getUserResults)
router.post("/api/test-results", saveResult)
router.get("/api/user-stats/:userId", getUserStats)

export default router
