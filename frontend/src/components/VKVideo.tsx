import { useState } from 'react'
import posterImg from '../assets/poster.jpg'
import '../styles/VKVideo.css'

interface VKVideoProps {
  videoUrl?: string
  posterUrl?: string
  title?: string
  subtitle?: string
}

function VKVideo({
  videoUrl = '',
  posterUrl = posterImg,
  title = 'Как это было',
  subtitle = 'Катя Чехова & DJ Nejtino — Дискотека 2000-х',
}: VKVideoProps) {
  const [open, setOpen] = useState(false)
  if (!videoUrl) return null

  return (
    <section className="vk-section" id="video">
      <div className="container">
        <div className="vk-head">
          <span className="vk-kicker">Видео</span>
          <h2 className="title-heavy">{title}</h2>
        </div>

        <div
          className="vk-card"
          onClick={() => setOpen(true)}
          style={{ backgroundImage: `url(${posterUrl})` }}
        >
          <div className="vk-card__overlay">
            <button className="vk-card__play" aria-label="Смотреть видео">
              ▶
            </button>
            <p className="vk-card__subtitle">{subtitle}</p>
          </div>
        </div>

        {open && (
          <div className="vk-modal" onClick={() => setOpen(false)}>
            <div className="vk-modal__body" onClick={(e) => e.stopPropagation()}>
              <button
                className="vk-modal__close"
                onClick={() => setOpen(false)}
                aria-label="Закрыть"
              >
                ✕
              </button>
              <div className="vk-modal__frame">
                <iframe
                  src={videoUrl}
                  title="VK Video"
                  allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default VKVideo