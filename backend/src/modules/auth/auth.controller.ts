import type { RequestHandler } from 'express'
import type { User } from '../users/users.types.js'
import * as authService from './auth.service.js'
import { registerSchema } from './auth.schemas.js'


export const register: RequestHandler<
  Record<string, string>, 
  User,
  unknown
> = async (req, res) => {
  const data = registerSchema.parse(req.body)
  const user = await authService.register(data)

  res.status(201).json(user)
}