import { AuthProvider } from 'react-admin'

// Хранилище access-токена в памяти
let inMemoryToken: string | null = null

export const getAccessToken = () => inMemoryToken
export const setAccessToken = (token: string | null) => { inMemoryToken = token }

export const authProvider: AuthProvider = {
  login: async ({ username, password }) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
      credentials: 'include', // <-- Чтобы браузер сохранил куку
    })

    if (!res.ok) throw new Error('Неверный логин или пароль')

    const data = await res.json()
    setAccessToken(data.accessToken)
  },

  logout: async () => {
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
    setAccessToken(null)
  },

  checkAuth: async () => {
    // Если токен есть в памяти, всё ок. 
    // Если нет (например, F5), пытаемся получить новый по куке.
    if (inMemoryToken) return

    const res = await fetch('/api/auth/refresh', {
      method: 'POST',
      credentials: 'include',
    })

    if (res.ok) {
      const data = await res.json()
      setAccessToken(data.accessToken)
    } else {
      throw new Error('Not authenticated')
    }
  },

  checkError: async (error) => {
    if (error?.status === 401 || error?.status === 403) {
      setAccessToken(null)
      throw new Error('Unauthorized')
    }
  },

  getIdentity: async () => ({ id: 'admin', fullName: 'Администратор' }),
  getPermissions: async () => 'admin',
}