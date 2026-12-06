import type { RequestHandler } from 'express'
import type { AuthLocals } from './auth.types.js'
import { AppError } from '../../shared/errors/AppError.js'
import { authenticate } from './auth.service.js'


export const requireAuth: RequestHandler<
  Record<string, string>,
  unknown,
  unknown,
  unknown,
  AuthLocals
> = async (req, res, next) => {
  const token: unknown = req.cookies?.session

  if (typeof token !== 'string' || token.length === 0) {
    throw new AppError('UNAUTHENTICATED', 'Authentication required')
  }

  const user = await authenticate(token)
  res.locals.user = user

  next()
}