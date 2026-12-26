import { Router } from 'express'
import { prisma } from '../prisma'
import { requireAuth } from '../middleware/auth'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const headliners = await prisma.headliner.findMany({ orderBy: { order: 'asc' } })
    res.json(headliners)
  } catch (error) { res.status(500).json({ error: 'Error' }) }
})

router.get('/:id', async (req, res) => {
  try {
    const headliner = await prisma.headliner.findUnique({ where: { id: String(req.params.id) } })
    if (!headliner) return res.status(404).json({ error: 'Not found' })
    res.json(headliner)
  } catch (error) { res.status(500).json({ error: 'Error' }) }
})

router.post('/', requireAuth, async (req, res) => {
  try {
    const { name, description, imageUrl, order, isHeadliner } = req.body
    if (!name) return res.status(400).json({ error: 'Name is required' })
    const headliner = await prisma.headliner.create({
      data: { name, description, imageUrl: imageUrl || null, order: Number(order) || 0, isHeadliner: Boolean(isHeadliner) }
    })
    res.status(201).json(headliner)
  } catch (error) { res.status(500).json({ error: 'Error' }) }
})

router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { name, description, imageUrl, order, isHeadliner } = req.body
    const headliner = await prisma.headliner.update({
      where: { id: String(req.params.id) },
      data: { name, description, imageUrl: imageUrl || null, order: Number(order) || 0, isHeadliner: Boolean(isHeadliner) }
    })
    res.json(headliner)
  } catch (error) { res.status(500).json({ error: 'Error' }) }
})

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    await prisma.headliner.delete({ where: { id: String(req.params.id) } })
    res.status(204).end()
  } catch (error) { res.status(500).json({ error: 'Error' }) }
})

export default router