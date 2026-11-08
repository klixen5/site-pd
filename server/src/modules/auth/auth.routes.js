import { Router } from 'express'
import { register, login, checkAuth } from './auth.handlers.js'

const router = Router()

router.post("/api/register", register)
router.post("/api/login", login)
router.get("/api/auth/check", checkAuth)

export default router
