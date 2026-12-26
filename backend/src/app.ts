import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import contentRouter from './routes/content'
import headlinersRouter from './routes/headliners'
import uploadRouter from './routes/upload'
import authRouter from './routes/auth'
import galleryRouter from './routes/gallery'
import { errorHandler } from './middleware/errorHandler'
import { UPLOAD_DIR, CORS_ORIGINS } from './config'

export function createApp() {
  const app = express()

  app.use(cors({ origin: CORS_ORIGINS, credentials: true }))
  app.use(express.json({ limit: '1mb' }))
  app.use(cookieParser())

  app.use('/uploads', express.static(UPLOAD_DIR))

  app.use('/api/auth', authRouter)
  app.use('/api/content', contentRouter)
  app.use('/api/gallery', galleryRouter)
  app.use('/api/headliners', headlinersRouter)
  app.use('/api/upload', uploadRouter)

  // 404 для API — JSON вместо HTML
  app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Not found', code: 'NOT_FOUND' })
  })

  app.use(errorHandler)

  return app
}