import { Router } from 'express'
import { requireAuth } from '../middleware/auth'
import * as galleryService from '../services/galleryService'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const images = await galleryService.listGalleryImages()
    res.json(images)
  } catch (error) {
    console.error('Failed to fetch gallery:', error)
    res.status(500).json({ error: 'Failed to fetch gallery' })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const image = await galleryService.getGalleryImage(String(req.params.id))
    if (!image) return res.status(404).json({ error: 'Not found' })
    res.json(image)
  } catch (error) {
    console.error('Failed to fetch image:', error)
    res.status(500).json({ error: 'Failed to fetch' })
  }
})

router.post('/', requireAuth, async (req, res) => {
  try {
    const { url, thumbnailUrl, order } = req.body
    const image = await galleryService.createGalleryImage({
      url,
      thumbnailUrl,
      order,
    })
    res.status(201).json(image)
  } catch (error) {
    console.error('Failed to create gallery image:', error)
    res.status(500).json({ error: 'Failed to create' })
  }
})

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { url, thumbnailUrl, order } = req.body
    const image = await galleryService.updateGalleryImage(
      String(req.params.id),
      { url, thumbnailUrl, order }
    )
    res.json(image)
  } catch (error) {
    console.error('Failed to update gallery image:', error)
    res.status(500).json({ error: 'Failed to update' })
  }
})

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await galleryService.deleteGalleryImage(String(req.params.id))
    res.status(204).end()
  } catch (error) {
    console.error('Failed to delete gallery image:', error)
    res.status(500).json({ error: 'Failed to delete' })
  }
})

export default router