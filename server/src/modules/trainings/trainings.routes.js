import { Router } from 'express'
import { getTrainings, createTraining, deleteTraining } from './trainings.handlers.js'
import { requireAdmin } from '../../middleware/requireAdmin.js'

const router = Router()

router.get("/api/training", getTrainings)
router.post("/api/admin/trainings", requireAdmin, createTraining)
router.delete("/api/admin/trainings/:id", requireAdmin, deleteTraining)

export default router
