import { prisma } from '../prisma'
import { thumbFromUrl } from './imageService'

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

export function createGalleryImage(input: GalleryImageInput) {
  return prisma.galleryImage.create({
    data: {
      url: input.url,
      thumbnailUrl: input.thumbnailUrl || thumbFromUrl(input.url),
      order: Number(input.order) || 0,
    },
  })
}

export function updateGalleryImage(id: string, input: GalleryImageInput) {
  return prisma.galleryImage.update({
    where: { id },
    data: {
      url: input.url,
      thumbnailUrl: input.thumbnailUrl || thumbFromUrl(input.url),
      order: Number(input.order) || 0,
    },
  })
}

export function deleteGalleryImage(id: string) {
  return prisma.galleryImage.delete({ where: { id } })
}