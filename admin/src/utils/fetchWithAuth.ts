import { getAccessToken, setAccessToken } from '../authProvider'

/**
 * Обёртка над fetch с автоматическим обновлением Access-токена.
 * Если запрос получает 401 — пробует обновить токен через Refresh-куку
 * и повторяет исходный запрос.
 */
export async function fetchWithAuth(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const headers = new Headers(options.headers || {})
  const token = getAccessToken()

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  // Для FormData НЕ ставим Content-Type — браузер сам выставит boundary
  if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  let res = await fetch(url, { ...options, headers, credentials: 'include' })

  // Если 401 — пробуем обновить токен
  if (res.status === 401 && token) {
    try {
      const refreshRes = await fetch('/api/auth/refresh', {
        method: 'POST',
        credentials: 'include',
      })

      if (refreshRes.ok) {
        const data = await refreshRes.json()
        setAccessToken(data.accessToken)
        headers.set('Authorization', `Bearer ${data.accessToken}`)
        res = await fetch(url, { ...options, headers, credentials: 'include' })
      } else {
        setAccessToken(null)
      }
    } catch (err) {
      console.error('Token refresh failed:', err)
      setAccessToken(null)
    }
  }

  return res
}