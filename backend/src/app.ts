import { documents } from './application/documents.js'
import { files } from './infrastructure/files.js'
import { documentRoutes } from './http/documents.js'
import { learningRoutes } from './http/learning.js'
import { learning } from './application/learning.js'
import { learningStore } from './infrastructure/learning.js'
import { identity } from './application/identity.js'
import { accounts } from './infrastructure/accounts.js'
import * as passwords from './infrastructure/password.js'
import * as tokens from './infrastructure/token.js'
import { createApi } from './http/api.js'
import { env } from './config/env.js'

const auth = identity(accounts, { ...passwords, ...tokens }, env.sessionTtlSeconds)
export const app = createApi(auth, env.nodeEnv === 'production', [
  learningRoutes(learning(learningStore)),
  documentRoutes(documents(files)),
])
