import path from 'path'

export const UPLOAD_DIR =
  process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads')

export const UPLOAD_URL_PREFIX = '/uploads'

export const PORT = Number(process.env.PORT) || 3000

export const CORS_ORIGINS = (
  process.env.CORS_ORIGINS || 'http://localhost:5173,http://localhost:5174'
)
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)