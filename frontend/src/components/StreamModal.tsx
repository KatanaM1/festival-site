import '../styles/StreamModal.css'

interface StreamModalProps {
  isOpen: boolean
  onClose: () => void
  streamUrl: string
}

const StreamModal = ({ isOpen, onClose, streamUrl }: StreamModalProps) => {
  if (!isOpen) return null

  return (
    <div className="stream-modal-overlay" onClick={onClose}>
      <div className="stream-modal-content" onClick={e => e.stopPropagation()}>
        <button className="stream-modal-close" onClick={onClose}>×</button>
        <div className="stream-modal-player">
          <iframe
            src={streamUrl}
            width="100%"
            height="100%"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            title="Трансляция"
          />
        </div>
      </div>
    </div>
  )
}

export default StreamModal