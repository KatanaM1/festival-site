import { Router } from 'express'
import { requireAuth } from '../middleware/auth'
import { validate } from '../middleware/validate'
import {
  createGalleryImageSchema,
  updateGalleryImageSchema,
} from '../schemas/gallery'
import * as galleryService from '../services/galleryService'

const router = Router()

router.get('/', async (req, res, next) => {
  try {
    const images = await galleryService.listGalleryImages()
    res.json(images)
  } catch (error) {
    next(error)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const image = await galleryService.getGalleryImage(String(req.params.id))
    if (!image) return res.status(404).json({ error: 'Not found' })
    res.json(image)
  } catch (error) {
    next(error)
  }
})

router.post(
  '/',
  requireAuth,
  validate(createGalleryImageSchema),
  async (req, res, next) => {
    try {
      const { url, thumbnailUrl, order } = req.body
      const image = await galleryService.createGalleryImage({
        url,
        thumbnailUrl,
        order,
      })
      res.status(201).json(image)
    } catch (error) {
      next(error)
    }
  }
)

router.put(
  '/:id',
  requireAuth,
  validate(updateGalleryImageSchema),
  async (req, res, next) => {
    try {
      const { url, thumbnailUrl, order } = req.body
      const image = await galleryService.updateGalleryImage(
        String(req.params.id),
        { url, thumbnailUrl, order }
      )
      res.json(image)
    } catch (error) {
      next(error)
    }
  }
)

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    await galleryService.deleteGalleryImage(String(req.params.id))
    res.status(204).end()
  } catch (error) {
    next(error)
  }
})

export default router