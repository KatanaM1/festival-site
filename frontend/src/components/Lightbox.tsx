import { useEffect } from 'react'
import '../styles/Lightbox.css'

interface LightboxProps {
  images: string[]
  currentIndex: number
  onClose: () => void
  onNavigate: (index: number) => void
}

const Lightbox = ({ images, currentIndex, onClose, onNavigate }: LightboxProps) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % images.length)
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [currentIndex, images.length, onClose, onNavigate])

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    onNavigate((currentIndex - 1 + images.length) % images.length)
  }

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    onNavigate((currentIndex + 1) % images.length)
  }

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Закрыть">×</button>
      
      <button className="lightbox-arrow lightbox-arrow--prev" onClick={handlePrev} aria-label="Назад">
        ‹
      </button>

      <div className="lightbox-image-wrapper" onClick={(e) => e.stopPropagation()}>
        <img 
          src={images[currentIndex]} 
          alt={`Фото ${currentIndex + 1}`} 
          className="lightbox-image"
        />
        <div className="lightbox-counter">
          {currentIndex + 1} / {images.length}
        </div>
      </div>

      <button className="lightbox-arrow lightbox-arrow--next" onClick={handleNext} aria-label="Вперёд">
        ›
      </button>
    </div>
  )
}

export default Lightbox