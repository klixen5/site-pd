import { identity } from './application/identity.js'
import { accounts } from './infrastructure/accounts.js'
import * as passwords from './infrastructure/password.js'
import * as tokens from './infrastructure/token.js'
import { createApi } from './http/api.js'
import { env } from './config/env.js'

const auth = identity(accounts, { ...passwords, ...tokens }, env.sessionTtlSeconds)
export const app = createApi(auth, env.nodeEnv === 'production', [])
