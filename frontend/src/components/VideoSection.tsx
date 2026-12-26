import '../styles/VideoSection.css'

interface VideoSectionProps {
  videoUrl: string
  title?: string
}

const extractYoutubeId = (url: string): string | null => {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([^&?/]+)/
  )
  return match ? match[1] : null
}

const VideoSection = ({ videoUrl, title }: VideoSectionProps) => {
  const videoId = extractYoutubeId(videoUrl)
  if (!videoId) return null

  return (
    <section id="video" className="video-section">
      <div className="container">
        <h2 className="title-heavy title-double" data-text="ВИДЕО">ВИДЕО</h2>

        {title && <p className="video-subtitle">{title}</p>}

        <div className="video-wrapper">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?rel=0`}
            title={title || 'Видео'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

export default VideoSection