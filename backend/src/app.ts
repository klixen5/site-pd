import express from 'express'
import { errorHandler } from './shared/middleware/errorHandler.js'
import { authRouter } from './modules/auth/auth.routes.js'


export const app = express()

app.use(express.json())

app.use('/api/auth/', authRouter)

app.use(errorHandler)