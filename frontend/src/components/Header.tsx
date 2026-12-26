import { useState } from 'react'
import '../styles/Header.css'
import StreamModal from './StreamModal'
import NewsTicker from './NewsTicker'

interface HeaderProps {
  streamActive?: boolean
  streamUrl?: string
  announcementText?: string
  announcementActive?: boolean
}

const Header = ({
  streamActive = false,
  streamUrl,
  announcementText,
  announcementActive,
}: HeaderProps) => {
  const [isStreamOpen, setIsStreamOpen] = useState(false)

  return (
    <div className="header-wrapper">
      {announcementActive && announcementText && (
        <NewsTicker text={announcementText} />
      )}

      <header className="header">
        <div className="header-container">
          <div className="logo">
            <span>VZAIMNO</span>
          </div>
          <nav className="nav">
            <a href="#about">О ФЕСТИВАЛЕ</a>
            <a href="#lineup">ЛАЙНАП</a>
            <a href="#gallery">ФОТО</a>
            <a href="#contacts">КОНТАКТЫ</a>
          </nav>
          <div className="header-right">
            {streamActive && streamUrl && (
              <button
                className="stream-btn"
                onClick={() => setIsStreamOpen(true)}
              >
                <span className="live-dot"></span> ТРАНСЛЯЦИЯ
              </button>
            )}
            <a href="tel:+79609696360" className="phone">
              + 7 960 969 63 60
            </a>
          </div>
        </div>
      </header>

      {streamActive && streamUrl && (
        <StreamModal
          isOpen={isStreamOpen}
          onClose={() => setIsStreamOpen(false)}
          streamUrl={streamUrl}
        />
      )}
    </div>
  )
}

export default Header