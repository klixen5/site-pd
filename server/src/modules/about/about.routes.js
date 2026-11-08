import { Router } from 'express'
import { getAbout } from './about.handlers.js'

const router = Router()

router.get("/api/about", getAbout)

export default router
