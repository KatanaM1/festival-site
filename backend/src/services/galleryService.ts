import { prisma } from '../prisma'
import { AppError } from '../utils/AppError'
import {
  thumbFromUrl,
  deleteImageFilesByUrls,
} from './imageService'

export interface GalleryImageInput {
  url: string
  thumbnailUrl?: string
  order?: number
}

export function listGalleryImages() {
  return prisma.galleryImage.findMany({ orderBy: { order: 'asc' } })
}

export function getGalleryImage(id: string) {
  return prisma.galleryImage.findUnique({ where: { id } })
}

export async function createGalleryImage(input: GalleryImageInput) {
  const thumb = input.thumbnailUrl || thumbFromUrl(input.url)

  try {
    return await prisma.galleryImage.create({
      data: {
        url: input.url,
        thumbnailUrl: thumb,
        order: Number(input.order) || 0,
      },
    })
  } catch (err) {
    // Компенсация: запись не создалась — удаляем файлы из запроса,
    // но только если они не используются другими записями
    await deleteFilesIfUnused([input.url, thumb]).catch(() => {})
    throw err
  }
}

export async function updateGalleryImage(id: string, input: GalleryImageInput) {
  const existing = await prisma.galleryImage.findUnique({ where: { id } })
  if (!existing) {
    throw new AppError(404, 'NOT_FOUND', 'Запись не найдена')
  }

  const newThumb = input.thumbnailUrl || thumbFromUrl(input.url)

  const updated = await prisma.galleryImage.update({
    where: { id },
    data: {
      url: input.url,
      thumbnailUrl: newThumb,
      order: Number(input.order) || 0,
    },
  })

  // Если url или thumb сменились — подчищаем старые файлы (если не используются)
  const oldUrls: string[] = []
  if (existing.url && existing.url !== input.url) oldUrls.push(existing.url)
  if (existing.thumbnailUrl && existing.thumbnailUrl !== newThumb) {
    oldUrls.push(existing.thumbnailUrl)
  }

  if (oldUrls.length) {
    await deleteFilesIfUnused(oldUrls).catch(() => {})
  }

  return updated
}

export async function deleteGalleryImage(id: string) {
  const existing = await prisma.galleryImage.findUnique({ where: { id } })
  if (!existing) return

  await prisma.galleryImage.delete({ where: { id } })

  // Удаляем файлы только после успешного удаления записи
  await deleteFilesIfUnused([existing.url, existing.thumbnailUrl]).catch(
    () => {}
  )
}

async function deleteFilesIfUnused(
  urls: (string | null | undefined)[]
): Promise<void> {
  const candidates = urls.filter((u): u is string => !!u)
  if (!candidates.length) return

  const used = await prisma.galleryImage.findMany({
    where: {
      OR: [
        { url: { in: candidates } },
        { thumbnailUrl: { in: candidates } },
      ],
    },
    select: { url: true, thumbnailUrl: true },
  })

  const usedSet = new Set<string>()
  for (const row of used) {
    if (row.url) usedSet.add(row.url)
    if (row.thumbnailUrl) usedSet.add(row.thumbnailUrl)
  }

  const toDelete = candidates.filter((u) => !usedSet.has(u))
  if (toDelete.length) {
    await deleteImageFilesByUrls(toDelete)
  }
}