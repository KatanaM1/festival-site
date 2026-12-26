import { z } from 'zod'

export const createGalleryImageSchema = z.object({
  url: z.string().min(1, 'url обязателен'),
  thumbnailUrl: z
    .string()
    .min(1)
    .nullable()
    .optional()
    .transform((v) => v ?? undefined),
  order: z.coerce.number().int().optional(),
})

export const updateGalleryImageSchema = createGalleryImageSchema