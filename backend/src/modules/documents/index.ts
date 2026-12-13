import { documents } from './application/documents.js'
import { files } from './infrastructure/files.js'
import { documentRoutes } from './presentation/routes.js'

export function documentsModule() {
  return documentRoutes(documents(files))
}
