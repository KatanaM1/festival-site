import sharp from 'sharp'
import path from 'path'
import fs from 'fs'
import { UPLOAD_DIR, UPLOAD_URL_PREFIX } from '../config'

export interface ImageVariants {
  fullUrl: string
  thumbnailUrl: string
}

export async function createImageVariants(
  file: Express.Multer.File
): Promise<ImageVariants> {
  const base = path.parse(file.filename).name

  const fullFilename = `full-${base}.jpg`
  const thumbFilename = `thumb-${base}.jpg`

  const fullPath = path.join(UPLOAD_DIR, fullFilename)
  const thumbPath = path.join(UPLOAD_DIR, thumbFilename)

  let fullCreated = false
  let thumbCreated = false

  try {
    const meta = await sharp(file.path, { failOn: 'none' }).metadata()
    console.log(
      `Image: ${file.filename} ${meta.width}x${meta.height} ${meta.format}`
    )

    await sharp(file.path, { failOn: 'none' })
      .rotate()
      .resize(1920, null, { withoutEnlargement: true })
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(fullPath)
    fullCreated = true

    await sharp(file.path, { failOn: 'none' })
      .rotate()
      .resize(400, 400, { fit: 'cover' })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(thumbPath)
    thumbCreated = true

    return {
      fullUrl: `${UPLOAD_URL_PREFIX}/${fullFilename}`,
      thumbnailUrl: `${UPLOAD_URL_PREFIX}/${thumbFilename}`,
    }
  } catch (err) {
    // Компенсация: если что-то упало — удаляем всё, что успели создать
    if (fullCreated) await fs.promises.unlink(fullPath).catch(() => {})
    if (thumbCreated) await fs.promises.unlink(thumbPath).catch(() => {})
    throw err
  } finally {
    await fs.promises.unlink(file.path).catch(() => {})
  }
}

export function thumbFromUrl(url: string): string {
  if (!url) return url

  if (url.includes(`${UPLOAD_URL_PREFIX}/full-`)) {
    return url.replace(
      `${UPLOAD_URL_PREFIX}/full-`,
      `${UPLOAD_URL_PREFIX}/thumb-`
    )
  }

  if (
    url.includes(`${UPLOAD_URL_PREFIX}/`) &&
    !url.includes(`${UPLOAD_URL_PREFIX}/thumb_`) &&
    !url.includes(`${UPLOAD_URL_PREFIX}/thumb-`)
  ) {
    return url.replace(
      `${UPLOAD_URL_PREFIX}/`,
      `${UPLOAD_URL_PREFIX}/thumb_`
    )
  }

  return url
}

export async function deleteImageFilesByUrls(urls: string[]): Promise<void> {
  for (const url of urls) {
    if (!url) continue

    const filename = path.basename(url)
    if (!filename) continue

    const fullPath = path.join(UPLOAD_DIR, filename)

    // защита от path traversal: путь должен быть строго внутри UPLOAD_DIR
    if (!fullPath.startsWith(UPLOAD_DIR + path.sep)) continue

    await fs.promises.unlink(fullPath).catch(() => {})
  }
}