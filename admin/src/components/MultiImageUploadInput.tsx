import React, { useState, useMemo, useRef, useEffect } from 'react'
import { useInput, Labeled } from 'react-admin'
import { fetchWithAuth } from '../utils/fetchWithAuth'

export const MultiImageUploadInput = ({ source, label }: { source: string; label?: string }) => {
  const { field } = useInput({ source })
  const [uploading, setUploading] = useState(false)

  const images: string[] = useMemo(() => {
    try {
      return field.value ? JSON.parse(field.value) : []
    } catch {
      return []
    }
  }, [field.value])

  const imagesRef = useRef<string[]>(images)
  useEffect(() => {
    imagesRef.current = images
  }, [images])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetchWithAuth('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}))
        throw new Error(errData.error || `HTTP ${res.status}`)
      }

      const data = await res.json()
      const newImages = [...imagesRef.current, data.url]
      imagesRef.current = newImages
      field.onChange(JSON.stringify(newImages))
    } catch (error: any) {
      console.error(error)
      alert(`Ошибка загрузки: ${error.message}`)
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleRemove = (index: number) => {
    const newImages = imagesRef.current.filter((_, i) => i !== index)
    imagesRef.current = newImages
    field.onChange(JSON.stringify(newImages))
  }

  return (
    <Labeled label={label || source}>
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '16px', padding: '10px', border: '1px solid #444', borderRadius: '4px' }}>
          {images.map((img, i) => (
            <div key={i} style={{ position: 'relative' }}>
              <img src={img} alt="preview" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '4px' }} />
              <button
                type="button"
                onClick={() => handleRemove(i)}
                style={{ position: 'absolute', top: '-5px', right: '-5px', background: '#e31e24', color: 'white', border: 'none', borderRadius: '50%', cursor: 'pointer', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                ×
              </button>
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', width: '100px', height: '100px', border: '1px dashed #666', borderRadius: '4px', justifyContent: 'center' }}>
            <input type="file" accept="image/*" onChange={handleUpload} disabled={uploading} style={{ width: '80px', fontSize: '10px' }} />
          </div>
        </div>
        <input type="hidden" {...field} />
      </div>
    </Labeled>
  )
}