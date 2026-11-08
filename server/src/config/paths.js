import path from 'path'
import { fileURLToPath } from 'url'

const serverRoot = fileURLToPath(new URL('../../', import.meta.url))

export const uploadRoot = path.join(serverRoot, 'uploads')
export const docUploadDir = path.join(uploadRoot, 'documents')
export const distPath = path.join(serverRoot, '../client/dist')
