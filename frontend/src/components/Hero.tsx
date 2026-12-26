import { useEffect, useState } from 'react'
import '../styles/Hero.css'

interface HeroProps {
  title: string
  subtitle: string
  imageUrl: string
  eventDateText?: string
  eventDateTimestamp?: string
}

const Hero = ({ title, subtitle, imageUrl, eventDateText, eventDateTimestamp }: HeroProps) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    const targetDate = eventDateTimestamp ? new Date(eventDateTimestamp).getTime() : new Date('2026-11-21T20:00:00').getTime()
    if (isNaN(targetDate)) return

    const interval = setInterval(() => {
      const distance = targetDate - new Date().getTime()
      if (distance < 0) { clearInterval(interval); return }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [eventDateTimestamp])

  return (
    <section className="hero" style={{ backgroundImage: `url(${imageUrl})` }}>
      <div className="hero-overlay"></div>
      <div className="hero-container">
        <div className="hero-badge"><span className="dot"></span> {subtitle}</div>
        <h1 className="hero-title">{title}</h1>
        <div className="hero-info">
          <h2 className="hero-date">{eventDateText || '21 НОЯБРЯ 2026 • 20:00 — 04:00'}</h2>
          <p className="hero-location">Дом Культур • Томск, ул. Усова 4, 2 этаж • 18+</p>
        </div>
        <div className="hero-actions">
          <a href="#lineup" className="btn-outline">СМОТРЕТЬ ЛАЙНАП</a>
          {/* Кнопка КУПИТЬ БИЛЕТ удалена */}
        </div>
        <div className="hero-countdown">
          <div className="countdown-title"><span className="dot"></span> ДО МЕРОПРИЯТИЯ ОСТАЛОСЬ</div>
          <div className="countdown-grid">
            <div className="countdown-item"><span className="num">{timeLeft.days}</span><span className="label">ДНЕЙ</span></div>
            <div className="countdown-item"><span className="num">{timeLeft.hours}</span><span className="label">ЧАСОВ</span></div>
            <div className="countdown-item"><span className="num">{timeLeft.minutes}</span><span className="label">МИНУТ</span></div>
            <div className="countdown-item red-text"><span className="num">{timeLeft.seconds}</span><span className="label">СЕКУНД</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero