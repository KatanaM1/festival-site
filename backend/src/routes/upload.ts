import { Router } from 'express'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { requireAuth } from '../middleware/auth'
import { createImageVariants } from '../services/imageService'
import { UPLOAD_DIR } from '../config'

const router = Router()

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
    cb(null, uniqueSuffix + path.extname(file.originalname).toLowerCase())
  },
})

const fileFilter = (req: any, file: Express.Multer.File, cb: any) => {
  const allowedMimes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/gif',
  ]
  const allowedExts = /\.(jpe?g|jfif|png|webp|gif)$/i
  if (
    allowedMimes.includes(file.mimetype.toLowerCase()) ||
    allowedExts.test(file.originalname)
  ) {
    return cb(null, true)
  }
  cb(new Error(`Недопустимый файл: ${file.originalname}`))
}

const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter,
})

router.post('/', requireAuth, (req, res) => {
  upload.single('file')(req, res, async (err) => {
    if (err) {
      if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
        return res
          .status(400)
          .json({ error: 'Файл слишком большой. Максимум 20 МБ.' })
      }
      return res.status(400).json({ error: err.message || 'Upload failed' })
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }

    try {
      const variants = await createImageVariants(req.file)
      res.json({ url: variants.fullUrl, thumbnailUrl: variants.thumbnailUrl })
    } catch (error: any) {
      console.error('Image processing error:', error)
      res.status(500).json({ error: 'Ошибка обработки изображения' })
    }
  })
})

export default router