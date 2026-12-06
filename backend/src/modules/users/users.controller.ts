import type { RequestHandler } from 'express'
import type { AuthLocals } from '../auth/auth.types.js'
import type { User } from './users.types.js'


export const getMe: RequestHandler<
  Record<string, string>,
  User,
  unknown,
  unknown,
  AuthLocals
> = async (req, res) => {
  res.status(200).json(res.locals.user);
};
