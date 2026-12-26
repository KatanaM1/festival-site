import HeadlinerCard from './HeadlinerCard'
import '../styles/Headliners.css'

interface Headliner {
  id: string
  name: string
  description?: string
  imageUrl: string
}

interface HeadlinersProps {
  headliners: Headliner[]
}

function Headliners({ headliners }: HeadlinersProps) {
  return (
    <section className="headliners">
      <h2 className="headliners-title">ХЕДЛАЙНЕРЫ</h2>
      <div className="headliners-grid">
        {headliners.map(h => (
          <HeadlinerCard key={h.id} headliner={h} />
        ))}
      </div>
    </section>
  )
}

export default Headliners