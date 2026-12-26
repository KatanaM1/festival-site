import '../styles/FloatingBar.css'
import { TICKET_URL } from '../config'

const FloatingBar = () => {
  return (
    <div className="floating-bar">
      <a
        href={TICKET_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-red"
      >
        КУПИТЬ БИЛЕТ
      </a>
    </div>
  )
}

export default FloatingBar