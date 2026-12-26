import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import path from 'path'
import contentRouter from './routes/content'
import headlinersRouter from './routes/headliners'
import uploadRouter from './routes/upload'
import authRouter from './routes/auth'
import galleryRouter from './routes/gallery'
import { errorHandler } from './middleware/errorHandler'

const app = express()
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173,http://localhost:5174').split(',').map(s => s.trim())

app.use(cors({ origin: allowedOrigins, credentials: true }))
app.use(express.json({ limit: '1mb' }))
app.use(cookieParser())
app.set('etag', 'strong')

app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')))

app.use('/api/auth', authRouter)
app.use('/api/content', contentRouter)
app.use('/api/headliners', headlinersRouter)
app.use('/api/gallery', galleryRouter) // <-- Подключение
app.use('/api/upload', uploadRouter)
app.use(errorHandler)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`))