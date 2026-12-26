import { PrismaClient } from '@prisma/client'
import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const prisma = new PrismaClient()
const UPLOAD_DIR = path.join(process.cwd(), 'uploads')

async function main() {
  const images = await prisma.galleryImage.findMany()
  console.log(`Найдено ${images.length} изображений`)

  let processed = 0
  let errors = 0

  for (const img of images) {
    // Пропускаем, если миниатюра уже есть
    if (img.thumbnailUrl) {
      continue
    }

    const oldPath = path.join(UPLOAD_DIR, path.basename(img.url))
    if (!fs.existsSync(oldPath)) {
      console.warn(`Файл не найден: ${oldPath}`)
      errors++
      continue
    }

    const ext = path.extname(img.url)
    const baseName = path.basename(img.url, ext)
    const fullFilename = `${baseName}.webp`
    const thumbFilename = `${baseName}-thumb.webp`

    const fullPath = path.join(UPLOAD_DIR, fullFilename)
    const thumbPath = path.join(UPLOAD_DIR, thumbFilename)

    try {
      // Полное изображение (ширина 1920)
      await sharp(oldPath)
        .resize(1920, null, { withoutEnlargement: true })
        .webp({ quality: 85 })
        .toFile(fullPath)

      // Миниатюра (400x400)
      await sharp(oldPath)
        .resize(400, 400, { fit: 'cover' })
        .webp({ quality: 80 })
        .toFile(thumbPath)

      // Обновляем запись в БД
      await prisma.galleryImage.update({
        where: { id: img.id },
        data: {
          url: `/uploads/${fullFilename}`,
          thumbnailUrl: `/uploads/${thumbFilename}`,
        },
      })

      // Удаляем старый файл (если он не совпадает с новым)
      if (oldPath !== fullPath && fs.existsSync(oldPath)) {
        fs.unlinkSync(oldPath)
      }

      processed++
      console.log(`✅ [${processed}/${images.length}] ${img.url}`)
    } catch (err: any) {
      console.error(`❌ Ошибка с ${img.url}:`, err.message)
      errors++
    }
  }

  console.log(`\nГотово! Обработано: ${processed}, ошибок: ${errors}`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())