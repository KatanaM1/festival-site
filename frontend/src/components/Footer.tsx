import '../styles/Footer.css'
import FAQ from './FAQ'

const Footer = () => {
  return (
    <>
      <FAQ />
      <footer id="contacts" className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="logo">
                <span>VZAIMNO</span>
              </div>
              <p>Фестиваль электронной музыки<br/>Дом Культур, ул. Усова 4</p>
            </div>
            <div className="footer-col">
              <h4>КОНТАКТЫ</h4>
              <a href="tel:+79609696360">+ 7 960 969 63 60</a>
              <a href="mailto:denistomsky@goldenfest.top"></a>
              <p>Булычев Александр Николаевич, организатор</p>
            </div>
            <div className="footer-col">
              <h4>СОЦСЕТИ</h4>
              <div className="socials">
                <a href="#"></a>
                <a href="https://vk.ru/club241181813" target="_blank" rel="noopener noreferrer">ВКонтакте</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 VZAIMNO · 18+</p>
            <div className="links">
              <a href="#">Оферта</a>
              <a href="#">Возврат билетов</a>
              <a href="#">Конфиденциальность</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer