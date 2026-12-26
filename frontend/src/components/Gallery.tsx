import { useState, useRef, useMemo } from 'react'
import Lightbox from './Lightbox'
import '../styles/Gallery.css'

interface GalleryImage {
  id: string
  url: string
  thumbnailUrl: string
  order: number
}

interface GalleryProps {
  images: GalleryImage[]
}

const INITIAL_COUNT = 12
const STEP = 12

const getThumbSrc = (img: GalleryImage) => img.thumbnailUrl || img.url

const Gallery = ({ images }: GalleryProps) => {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const sortedImages = useMemo(
    () => [...(images || [])].sort((a, b) => a.order - b.order),
    [images]
  )

  if (sortedImages.length === 0) return null

  const visibleImages = sortedImages.slice(0, visibleCount)
  const hasMore = visibleCount < sortedImages.length
  const isExpanded = visibleCount > INITIAL_COUNT

  const fullImageUrls = visibleImages.map((img) => img.url)

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + STEP, sortedImages.length))
  }

  const handleCollapse = () => {
    setVisibleCount(INITIAL_COUNT)
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="gallery" className="gallery-section" ref={sectionRef}>
      <div className="container">
        <div className="gallery-header">
          <span className="gallery-kicker">
            Фотоотчёт · {sortedImages.length} фото
          </span>
          <h2 className="title-heavy title-double" data-text="ФОТО">
            ФОТО
          </h2>
          <p className="gallery-subtitle">
            Свет, эмоции и люди фестиваля VZAIMNO
          </p>
        </div>

        <div className="gallery-grid">
          {visibleImages.map((img, i) => (
            <div
              key={img.id}
              className="gallery-item"
              onClick={() => setLightboxIndex(i)}
            >
              <img
                src={getThumbSrc(img)}
                alt={`Фото ${i + 1}`}
                width={600}
                height={750}
                loading="lazy"
                decoding="async"
                fetchPriority={i < 6 ? 'high' : 'low'}
                onError={(e) => {
                  const el = e.currentTarget
                  if (el.src !== img.url) el.src = img.url
                }}
              />
              <span className="gallery-item__num">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          ))}
        </div>

        <div className="gallery-actions">
          {hasMore && (
            <button className="gallery-btn" onClick={handleShowMore}>
              Показать ещё ({sortedImages.length - visibleCount})
            </button>
          )}

          {isExpanded && (
            <button
              className="gallery-btn gallery-btn--collapse"
              onClick={handleCollapse}
            >
              Свернуть
            </button>
          )}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={fullImageUrls}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  )
}

export default Gallery