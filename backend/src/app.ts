import { createApi } from './shared/http/api.js'
import { env } from './shared/infrastructure/env.js'
import { identityModule } from './modules/identity/index.js'
import { testingModule } from './modules/testing/index.js'
import { documentsModule } from './modules/documents/index.js'

export const app = createApi(
  identityModule(env.sessionTtlSeconds, env.nodeEnv === 'production'),
  [testingModule(), documentsModule()],
)
