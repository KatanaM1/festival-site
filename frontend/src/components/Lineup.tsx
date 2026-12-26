import { useState } from 'react'
import '../styles/Lineup.css'
import BioModal from './BioModal'

interface Headliner {
  id: string
  name: string
  description?: string
  imageUrl?: string
  isHeadliner: boolean
}

const Lineup = ({ headliners }: { headliners: Headliner[] }) => {
  const [selectedHeadliner, setSelectedHeadliner] = useState<Headliner | null>(null)

  // Фильтруем: главные на сцену, остальных в полный список
  const mainHeadliners = headliners.filter(h => h.isHeadliner)
  const fullLineup = headliners.filter(h => !h.isHeadliner)

  return (
    <section id="lineup" className="lineup-section">
      <div className="lineup-watermark">2000s</div>
      <div className="container">
        <h2 className="title-heavy title-double" data-text="ЛАЙНАП">ЛАЙНАП</h2>

        <h3 className="subtitle">Хедлайнеры</h3>
        <div className="headliners-grid">
          {mainHeadliners.map((h) => (
            <div key={h.id} className="headliner-card">
              <div className="card-image-wrapper">
                {h.imageUrl ? <img src={h.imageUrl} alt={h.name} /> : <div className="no-image">Нет фото</div>}
                <div className="card-overlay">
                  <span className="card-tag">ХЕДЛАЙНЕР</span>
                  <h4 className="card-name">{h.name}</h4>
                </div>
              </div>
              <div className="card-content">
                <p className="card-desc">{h.description || 'Описание отсутствует'}</p>
                <button className="card-btn" onClick={() => setSelectedHeadliner(h)}>ФОТО, ВИДЕО, БИО</button>
              </div>
            </div>
          ))}
        </div>

        <h3 className="subtitle mt-60">Полный лайнап</h3>
        <div className="full-lineup-grid">
          {fullLineup.map((h) => (
            <div key={h.id} className="full-card">
              {h.imageUrl ? <img src={h.imageUrl} alt={h.name} /> : <div className="no-image">Нет фото</div>}
              <div className="full-card-content">
                <h4>{h.name}</h4>
                <button className="round-btn" onClick={() => setSelectedHeadliner(h)}>→</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BioModal isOpen={!!selectedHeadliner} onClose={() => setSelectedHeadliner(null)} headliner={selectedHeadliner} />
    </section>
  )
}

export default Lineup