import '../styles/FAQ.css'

const FAQ = () => {
  const items = [
    "Можно ли вернуть билет?",
    "Есть ли возрастное ограничение?",
    "Будет ли вода и еда?",
    "Как я получу билет?",
    "Есть ли дресс-код?"
  ]

  return (
    <section className="faq-section">
      <div className="container">
        <h2 className="title-heavy">ЧАСТЫЕ ВОПРОСЫ</h2>
        <div className="faq-list">
          {items.map((item, i) => (
            <div key={i} className="faq-item">
              <span>{item}</span>
              <span className="plus">+</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ