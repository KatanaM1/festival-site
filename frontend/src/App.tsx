import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Lineup from './components/Lineup'
import VKVideo from './components/VKVideo'
import About from './components/About'
import Gallery from './components/Gallery'
import Footer from './components/Footer'
import './styles/global.css'

interface SiteContent {
  id: string
  heroTitle: string
  heroSubtitle: string
  heroImageUrl: string
  eventDateText?: string
  eventDateTimestamp?: string
  aboutTitle?: string
  aboutDescription?: string
  aboutImages?: string
  streamUrl?: string
  streamActive?: boolean
  announcementText?: string
  announcementActive?: boolean
}

interface Headliner {
  id: string
  name: string
  description?: string
  imageUrl?: string
  order: number
  isHeadliner: boolean
}

interface GalleryImage {
  id: string
  url: string
  thumbnailUrl: string
  order: number
}

function App() {
  const [content, setContent] = useState<SiteContent | null>(null)
  const [headliners, setHeadliners] = useState<Headliner[]>([])
  const [gallery, setGallery] = useState<GalleryImage[]>([])

  useEffect(() => {
    Promise.all([
      fetch('/api/content').then(res => res.json()),
      fetch('/api/headliners').then(res => res.json()),
      fetch('/api/gallery').then(res => res.json())
    ])
      .then(([contentData, headlinersData, galleryData]) => {
        setContent(contentData)
        setHeadliners(headlinersData)
        setGallery(galleryData)
      })
      .catch(error => {
        console.error('API Error:', error)
      })
  }, [])

  if (!content) {
    return <div className="loading">Загрузка...</div>
  }

  let aboutImagesArray: string[] = []
  if (content.aboutImages) {
    try {
      aboutImagesArray = JSON.parse(content.aboutImages)
    } catch (e) {
      console.error('Failed to parse aboutImages:', e)
    }
  }

  return (
    <div className="app">
      <Header
        streamActive={content.streamActive || false}
        streamUrl={content.streamUrl}
        announcementText={content.announcementText}
        announcementActive={content.announcementActive}
      />
      <main>
        <Hero
          title={content.heroTitle}
          subtitle={content.heroSubtitle}
          imageUrl={content.heroImageUrl}
          eventDateText={content.eventDateText || '21 НОЯБРЯ 2026 • 20:00 — 04:00'}
          eventDateTimestamp={content.eventDateTimestamp || '2026-11-21T20:00:00'}
        />
        <Lineup headliners={headliners} />
        <About
          title={content.aboutTitle || 'САМЫЙ МАСШТАБНЫЙ ФЕСТИВАЛЬ'}
          description={content.aboutDescription || ''}
          images={aboutImagesArray}
        />
        <VKVideo videoUrl="https://vkvideo.ru/video_ext.php?oid=-125704030&id=456239705&hd=4" />
        <Gallery images={gallery} />
      </main>
      <Footer />
    </div>
  )
}

export default App