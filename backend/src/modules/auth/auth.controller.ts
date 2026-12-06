import type { RequestHandler } from 'express'
import type { User } from '../users/users.types.js'
import * as authService from './auth.service.js'
import { registerSchema, loginSchema } from './auth.schemas.js'
import { env } from '../../config/env.js'


export const register: RequestHandler<
  Record<string, string>, 
  User,
  unknown
> = async (req, res) => {
  const data = registerSchema.parse(req.body)
  const user = await authService.register(data)

  res.status(201).json(user)
}

export const login: RequestHandler<
  Record<string, string>,
  User,
  unknown
> = async (req, res) => {
  const data = loginSchema.parse(req.body)
  const { user, token, expiresAt } = await authService.login(data)

  res.cookie('session', token, {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: 'lax',
    path: '/',
    expires: expiresAt
  })

  res.status(200).json(user)
}

export const logout: RequestHandler<
  Record<string, string>,
  void,
  unknown
> = async (req, res) => {
  const token: unknown = req.cookies?.session

  if (typeof token === 'string' && token.length > 0) {
    await authService.logout(token)
  }

  res.clearCookie('session', {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: 'lax',
    path: '/'
  })

  res.status(204).end()
}