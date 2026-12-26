import '../styles/Tickets.css'
import { TICKET_URL } from '../config' // <-- Импорт

const Tickets = () => {
  return (
    <section id="tickets" className="tickets-section">
      <div className="container">
        <div className="tickets-header">
          <h2 className="title-heavy">БИЛЕТЫ</h2>
          <div className="tickets-alert"><span className="dot"></span> КОЛИЧЕСТВО БИЛЕТОВ ОГРАНИЧЕНО</div>
        </div>
        
        <div className="tickets-grid">
          <div className="ticket-card">
            <h3>Танцпол</h3>
            <p className="sub">Стоячий вход</p>
            <div className="price">2 000 ₽</div>
            <ul>
              <li>Вход на все три танцпола</li>
              <li>Доступ к фуд-корту и бару</li>
              <li>Гардероб включён</li>
            </ul>
            <a href={TICKET_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">КУПИТЬ</a>
          </div>

          <div className="ticket-card popular">
            <div className="pop-tag">ВЫБОР ГОСТЕЙ</div>
            <h3>VIP</h3>
            <p className="sub">Стол в ложе</p>
            <div className="price">5 000 ₽</div>
            <ul>
              <li>Всё из тарифа «Танцпол»</li>
              <li>Стол в VIP-ложе</li>
              <li>Персональное обслуживание</li>
            </ul>
            <a href={TICKET_URL} target="_blank" rel="noopener noreferrer" className="btn-red">КУПИТЬ</a>
          </div>

          <div className="ticket-card">
            <h3>VIP+ Бекстейдж</h3>
            <p className="sub">Стол в ложе</p>
            <div className="price">15 000 ₽</div>
            <ul>
              <li>Всё из тарифа VIP</li>
              <li>Доступ к бекстейджу</li>
              <li>Встреча с артистами</li>
            </ul>
            <a href={TICKET_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">КУПИТЬ</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Tickets