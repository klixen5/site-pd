import { testingService } from './application/service.js'
import { attempts } from './infrastructure/attempts.js'
import { results } from './infrastructure/results.js'
import { tests } from './infrastructure/tests.js'
import { testingRoutes } from './presentation/routes.js'

export function testingModule() {
  return testingRoutes(testingService(tests, attempts, results))
}
