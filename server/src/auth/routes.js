import express from 'express'
import { register, login, authCheck } from './handlers.js'


const authRouter = express.Router()

authRouter.post('/register', register)
authRouter.post('/login', login)
authRouter.get('/auth/check', authCheck)


export { authRouter }