import '../styles/HeadlinerCard.css'

interface Headliner {
  id: string
  name: string
  description?: string
  imageUrl: string
}

function HeadlinerCard({ headliner }: { headliner: Headliner }) {
  return (
    <div className="headliner-card">
      <img
        className="headliner-image"
        src={headliner.imageUrl}
        alt={headliner.name}
      />
      <div className="headliner-info">
        <h3 className="headliner-name">{headliner.name}</h3>
        {headliner.description && (
          <p className="headliner-description">{headliner.description}</p>
        )}
      </div>
    </div>
  )
}

export default HeadlinerCard