import React, { useState } from 'react'
import { useInput, Labeled } from 'react-admin'
import { fetchWithAuth } from '../utils/fetchWithAuth'

interface ImageUploadInputProps {
  source: string
  label?: string
}

const ImageUploadInput = ({ source, label }: ImageUploadInputProps) => {
  const { field } = useInput({ source })
  const [uploading, setUploading] = useState(false)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetchWithAuth('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}))
        throw new Error(errData.error || `HTTP ${response.status}`)
      }

      const data = await response.json()
      field.onChange(data.url)
    } catch (error: any) {
      console.error(error)
      alert(`Ошибка при загрузке: ${error.message}`)
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  return (
    <Labeled label={label || source}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
        {field.value && (
          <img
            src={field.value}
            alt="Preview"
            style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '4px' }}
          />
        )}
        <input type="file" accept="image/*" onChange={handleUpload} disabled={uploading} />
        {uploading && <span>Загрузка...</span>}
        <input type="hidden" {...field} />
      </div>
    </Labeled>
  )
}

export default ImageUploadInput