import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

async function main() {
  const dir = process.env.UPLOADS_DIR || '/var/www/vzaimno/backend/uploads'
  const files = fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f) && !f.startsWith('thumb_'))

  console.log(`Найдено файлов: ${files.length}`)

  let done = 0
  let skipped = 0
  let failed = 0

  for (const f of files) {
    const src = path.join(dir, f)
    const dst = path.join(dir, `thumb_${f}`)
    if (fs.existsSync(dst)) {
      skipped++
      continue
    }
    try {
      await sharp(src)
        .rotate()
        .resize({ width: 600, height: 750, fit: 'cover', position: 'centre' })
        .jpeg({ quality: 75, mozjpeg: true })
        .toFile(dst)
      done++
      if (done % 20 === 0) console.log(`✓ ${done} / ${files.length}`)
    } catch (e) {
      failed++
      console.error(`✗ ${f}: ${(e as Error).message}`)
    }
  }

  console.log(`Готово. Создано: ${done}, пропущено: ${skipped}, ошибок: ${failed}`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})