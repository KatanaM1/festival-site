import '../styles/NewsTicker.css'

interface NewsTickerProps {
  text: string
}

const NewsTicker = ({ text }: NewsTickerProps) => {
  if (!text) return null

  return (
    <div className="news-ticker">
      <div className="ticker-track">
        {[...Array(10)].map((_, i) => (
          <span key={i} className="ticker-item">✦ {text}</span>
        ))}
      </div>
    </div>
  )
}

export default NewsTicker