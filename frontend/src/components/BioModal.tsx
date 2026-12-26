import '../styles/BioModal.css'

interface Headliner {
  id: string
  name: string
  description?: string
  imageUrl?: string
}

interface BioModalProps {
  isOpen: boolean
  onClose: () => void
  headliner: Headliner | null
}

const BioModal = ({ isOpen, onClose, headliner }: BioModalProps) => {
  if (!isOpen || !headliner) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-grid">
          {headliner.imageUrl && (
            <div className="modal-image">
              <img src={headliner.imageUrl} alt={headliner.name} />
            </div>
          )}
          <div className="modal-info">
            <span className="card-tag">ХЕДЛАЙНЕР</span>
            <h2 className="modal-title">{headliner.name}</h2>
            <p className="modal-desc">
              {headliner.description || 'Описание отсутствует'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BioModal