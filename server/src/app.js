import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { uploadRoot, distPath } from './config/paths.js'
import authRoutes from './modules/auth/auth.routes.js'
import testsRoutes from './modules/tests/tests.routes.js'
import testResultsRoutes from './modules/testResults/testResults.routes.js'
import aboutRoutes from './modules/about/about.routes.js'
import documentsRoutes from './modules/documents/documents.routes.js'
import trainingsRoutes from './modules/trainings/trainings.routes.js'

const app = express()

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(uploadRoot))

app.use(authRoutes)
app.use(testsRoutes)
app.use(testResultsRoutes)
app.use(aboutRoutes)
app.use(documentsRoutes)
app.use(trainingsRoutes)

if (fs.existsSync(distPath)) {
  app.use(express.static(distPath))
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'))
  })
}

export default app
