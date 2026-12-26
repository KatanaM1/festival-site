import { Router } from 'express'
import { prisma } from '../prisma'
import { requireAuth } from '../middleware/auth'

const router = Router()

router.get('/', async (req, res) => {
  try {
    let content = await prisma.siteContent.findFirst()
    if (!content) {
      content = await prisma.siteContent.create({
        data: {
          heroTitle: 'VZAIMNO',
          heroSubtitle: 'Фестиваль электронной музыки',
          heroImageUrl: '/default-hero.jpg',
          eventDateText: '21 НОЯБРЯ 2026 • 20:00 — 04:00',
          eventDateTimestamp: '2026-11-21T20:00:00',
          aboutImages: '[]',
        }
      })
    }
    res.json(content)
  } catch (error) { res.status(500).json({ error: 'Error' }) }
})

router.get('/:id', async (req, res) => {
  try {
    const content = await prisma.siteContent.findUnique({ where: { id: String(req.params.id) } })
    if (!content) return res.status(404).json({ error: 'Not found' })
    res.json(content)
  } catch (error) { res.status(500).json({ error: 'Error' }) }
})

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params
    const { heroTitle, heroSubtitle, heroImageUrl, eventDateText, eventDateTimestamp, aboutTitle, aboutDescription, aboutImages, streamUrl, streamActive, announcementText, announcementActive } = req.body
    const content = await prisma.siteContent.update({
      where: { id: String(id) },
      data: { heroTitle, heroSubtitle, heroImageUrl, eventDateText, eventDateTimestamp, aboutTitle, aboutDescription, aboutImages, streamUrl, streamActive, announcementText, announcementActive }
    })
    res.json(content)
  } catch (error) { res.status(500).json({ error: 'Error' }) }
})

export default router