import React, { useState } from 'react'
import { useNotify, useRefresh } from 'react-admin'
import { fetchWithAuth } from '../utils/fetchWithAuth'

const BATCH_SIZE = 3

export const BulkGalleryUpload = () => {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState({ current: 0, total: 0, errors: 0 })
  const notify = useNotify()
  const refresh = useRefresh()

  const processFile = async (file: File): Promise<boolean> => {
    try {
      const formData = new FormData()
      formData.append('file', file)
      const uploadRes = await fetchWithAuth('/api/upload', { method: 'POST', body: formData })
      if (!uploadRes.ok) return false
      const { url } = await uploadRes.json()

      const createRes = await fetchWithAuth('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, order: 0 }),
      })
      return createRes.ok
    } catch {
      return false
    }
  }

  const handleFolderSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    const imageFiles = Array.from(files).filter(
      (f) => f.type.startsWith('image/') && !f.name.startsWith('.')
    )
    if (imageFiles.length === 0) {
      notify('В выбранной папке нет изображений', { type: 'warning' })
      return
    }

    setUploading(true)
    setProgress({ current: 0, total: imageFiles.length, errors: 0 })

    let successCount = 0
    let failCount = 0

    for (let i = 0; i < imageFiles.length; i += BATCH_SIZE) {
      const batch = imageFiles.slice(i, i + BATCH_SIZE)
      const results = await Promise.all(batch.map(processFile))
      successCount += results.filter(Boolean).length
      failCount += results.filter((r) => !r).length
      setProgress({ current: Math.min(i + BATCH_SIZE, imageFiles.length), total: imageFiles.length, errors: failCount })
    }

    setUploading(false)
    e.target.value = ''

    if (successCount > 0) {
      notify(`Загружено ${successCount} фото${failCount > 0 ? `, ошибок: ${failCount}` : ''}`, {
        type: failCount > 0 ? 'warning' : 'success',
      })
      refresh()
    } else {
      notify('Не удалось загрузить фото', { type: 'error' })
    }
    setProgress({ current: 0, total: 0, errors: 0 })
  }

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', margin: '5px 0' }}>
      <input
        type="file"
        // @ts-ignore
        webkitdirectory=""
        // @ts-ignore
        directory=""
        multiple
        accept="image/*"
        onChange={handleFolderSelect}
        style={{ display: 'none' }}
        id="bulk-folder-input"
      />
      <button
        type="button"
        onClick={() => {
          if (!uploading) document.getElementById('bulk-folder-input')?.click()
        }}
        disabled={uploading}
        style={{
          padding: '8px 16px',
          border: 'none',
          borderRadius: '4px',
          background: uploading ? '#888' : '#007bff', // Синяя кнопка в стиле React-Admin
          color: '#fff',
          cursor: uploading ? 'not-allowed' : 'pointer',
          fontWeight: 600,
          fontSize: '0.875rem',
          fontFamily: 'inherit',
          boxShadow: uploading ? 'none' : '0px 2px 4px rgba(0,0,0,0.2)',
        }}
      >
        {uploading ? `Загрузка ${progress.current}/${progress.total}...` : 'Загрузить папку'}
      </button>
    </div>
  )
}