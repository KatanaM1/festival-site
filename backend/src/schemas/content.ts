import { z } from 'zod'

export const updateContentSchema = z.object({
  heroTitle: z.string().optional(),
  heroSubtitle: z.string().optional(),
  heroImageUrl: z.string().optional(),
  eventDateText: z.string().optional(),
  eventDateTimestamp: z.string().optional(),
  aboutTitle: z.string().optional(),
  aboutDescription: z.string().optional(),
  aboutImages: z.string().optional(),
  streamUrl: z.string().optional(),
  streamActive: z.boolean().optional(),
  announcementText: z.string().optional(),
  announcementActive: z.boolean().optional(),
})