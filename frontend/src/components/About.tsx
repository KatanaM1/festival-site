import { useRef, useState } from 'react'
import '../styles/About.css'

interface AboutProps {
  title: string
  description: string
  images: string[]
}

const About = ({ title, description, images }: AboutProps) => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const galleryImages = images || []

  // Чистим описание от \r и битых символов, режем на абзацы
  const paragraphs = (description || '')
    .replace(/\r/g, '')
    .replace(/[\uFFFD\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)

  // Заголовок вида "Катя Чехова & DJ Nejtino" — разбиваем по &, чтобы не ломать каждое слово
  const titleParts = (title || '')
    .split('&')
    .map((s) => s.trim())
    .filter(Boolean)
  const hasAmp = titleParts.length === 2

  const scrollByCards = (dir: 1 | -1) => {
    const el = scrollRef.current
    if (!el) return
    const card = el.querySelector('.carousel-item') as HTMLElement | null
    const amount = card ? card.offsetWidth + 14 : 320
    el.scrollBy({ left: dir * amount, behavior: 'smooth' })
  }

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const card = el.querySelector('.carousel-item') as HTMLElement | null
    if (!card) return
    const step = card.offsetWidth + 14
    const idx = Math.round(el.scrollLeft / step)
    setCurrentIndex(Math.max(0, Math.min(galleryImages.length - 1, idx)))
  }

  const progress =
    galleryImages.length > 1
      ? ((currentIndex + 1) / galleryImages.length) * 100
      : 100

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-left">
            <span className="section-tag">О ФЕСТИВАЛЕ</span>

            {hasAmp ? (
              <h2 className="title-heavy about-title">
                <span className="about-title__line">{titleParts[0]}</span>
                <span className="about-title__amp">&amp;</span>
                <span className="about-title__line">{titleParts[1]}</span>
              </h2>
            ) : (
              <h2 className="title-heavy about-title">{title}</h2>
            )}

            <div className="about-text">
              {paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>

            <div className="about-chips">
              <span className="about-chip">Живой звук</span>
              <span className="about-chip">DJ-сет</span>
              <span className="about-chip">До поздней ночи</span>
            </div>
          </div>

          <div className="about-right">
            {galleryImages.length > 0 && (
              <div className="about-carousel-stage">
                <div className="about-carousel-top">
                  <span className="about-carousel-label">
                    Афиша и атмосфера
                  </span>

                  <div className="about-carousel-controls">
                    <span className="about-carousel-counter">
                      {String(Math.min(currentIndex + 1, galleryImages.length)).padStart(2, '0')}{' '}
                      / {String(galleryImages.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      className="carousel-arrow"
                      onClick={() => scrollByCards(-1)}
                      aria-label="Назад"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="carousel-arrow"
                      onClick={() => scrollByCards(1)}
                      aria-label="Вперёд"
                    >
                      ›
                    </button>
                  </div>
                </div>

                <div
                  className="about-carousel"
                  ref={scrollRef}
                  onScroll={handleScroll}
                >
                  {galleryImages.map((img, i) => (
                    <div key={i} className="carousel-item">
                      <img
                        src={img}
                        alt={`Фото ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="carousel-item__index">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="about-carousel-progress">
                  <span
                    className="about-carousel-progress__bar"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About