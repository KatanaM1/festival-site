import { Router } from 'express'
import jwt from 'jsonwebtoken'

const router = Router()

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET || 'dev-access-secret'
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'dev-refresh-secret'

// Генерация токенов
const generateTokens = (login: string) => {
  const accessToken = jwt.sign({ login }, ACCESS_SECRET, { expiresIn: '15m' })
  const refreshToken = jwt.sign({ login }, REFRESH_SECRET, { expiresIn: '7d' })
  return { accessToken, refreshToken }
}

// ЛОГИН
router.post('/login', (req, res) => {
  const { username, password } = req.body
  const adminLogin = process.env.ADMIN_LOGIN || 'admin'
  const adminPassword = process.env.ADMIN_PASSWORD

  if (username === adminLogin && password === adminPassword) {
    const { accessToken, refreshToken } = generateTokens(username)

    // Устанавливаем refresh-токен в httpOnly-куку
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 дней
    })

    return res.json({ accessToken }) // Отдаем access-токен в теле
  }

  res.status(401).json({ error: 'Invalid credentials' })
})

// ОБНОВЛЕНИЕ ТОКЕНА (вызывается, когда access-токен истек)
router.post('/refresh', (req, res) => {
  const refreshToken = req.cookies.refreshToken

  if (!refreshToken) {
    return res.status(401).json({ error: 'No refresh token' })
  }

  try {
    const payload = jwt.verify(refreshToken, REFRESH_SECRET) as { login: string }
    
    // Генерируем новую пару (можно только access, но лучше обновлять оба)
    const { accessToken, refreshToken: newRefresh } = generateTokens(payload.login)

    // Обновляем куку
    res.cookie('refreshToken', newRefresh, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    return res.json({ accessToken })
  } catch (err) {
    return res.status(401).json({ error: 'Invalid refresh token' })
  }
})

// ЛОГАУТ
router.post('/logout', (req, res) => {
  res.clearCookie('refreshToken')
  res.json({ success: true })
})

export default router