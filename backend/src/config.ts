import path from 'path'

export const UPLOAD_DIR =
  process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads')

export const UPLOAD_URL_PREFIX = '/uploads'