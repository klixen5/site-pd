import type { Express } from 'express'
import { identity } from './application/identity.js'
import { accounts } from './infrastructure/accounts.js'
import * as passwords from './infrastructure/password.js'
import * as tokens from './infrastructure/token.js'
import { mountIdentity } from './presentation/routes.js'

export function identityModule(ttlSeconds: number, secure: boolean) {
  const auth = identity(accounts, { ...passwords, ...tokens }, ttlSeconds)
  return (app: Express) => mountIdentity(app, auth, secure)
}
