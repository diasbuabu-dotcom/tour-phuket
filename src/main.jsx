import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CalendarDays, Clock3, Leaf, MapPin, Menu, MessageCircle, Phone, Send, Star, X } from 'lucide-react';
import '@fontsource-variable/manrope';
import './styles.css';
import { benefits, nav, points, reviews, services } from './data.js';
import { Booking, Modal } from './booking.jsx';

const asset = (file) => `${import.meta.env.BASE_URL}images/${file}`;
const currentYear = new Date().getFullYear();

function Brand() {
  return <a href="#top" className="brand" aria-label="Аптека Листок — главная">
    <span className="brand-mark"><Leaf size={21} strokeWidth={2.1} /></span>
    <span><strong>листок</strong><small>АПТЕКА РЯДОМ</small></span>
  </a>;
}

function BookButton({ onClick, label = 'Записаться онлайн', secondary = false, children }) {
  return <button className={`button ${secondary ? 'button-light' : 'button-primary'}`} type="button" onClick={onClick}>
    {children ?? <CalendarDays size={18} aria-hidden="true" />}{label}
  </button>;
}

function SectionIntro({ label, title, description }) {
  return <div className="section-intro">
    <span className="eyebrow">{label}</span><h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

function App() {
  const [menu, setMenu] = useState(false);
  const [booking, setBooking] = useState(null);
  const [contact, setContact] = useState('');
  const open = (service = '') => { setMenu(false); setBooking({ service }); };
  const goHome = () => {
    setBooking(null);
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  return <>
    <a className="skip" href="#main">Перейти к содержимому</a>
    <div id="top" aria-hidden="true" />
    <header className="header">
      <div className="site-width header-inner">
        <Brand />
        <nav className={`nav ${menu ? 'nav-open' : ''}`} id="site-nav" aria-label="Основная навигация">
          {nav.map(item => <a key={item.href} href={item.href} onClick={() => setMenu(false)}>{item.title}</a>)}
        </nav>
        <BookButton onClick={() => open()} label="Записаться" />
        <button type="button" className="menu-toggle icon-button" aria-expanded={menu} aria-controls="site-nav"
          aria-label={menu ? 'Закрыть меню' : 'Открыть меню'} onClick={() => setMenu(!menu)}>
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
    <main id="main">
      <div className="site-width">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="eyebrow"><Leaf size={15} /> АПТЕКА РЯДОМ С ДОМОМ</span>
            <h1 id="hero-title">Забота о здоровье <em>начинается рядом</em></h1>
            <p>Поможем сориентироваться в аптечном ассортименте, подобрать уход и забрать заказ в удобное время.</p>
            <div className="hero-actions">
              <BookButton onClick={() => open()} />
              <a href="#services" className="button button-quiet">Выбрать услугу</a>
            </div>
          </div>
          <div className="hero-photo">
            <img src={asset('hero.webp')} alt="Фармацевт аптеки «Листок» за стойкой" fetchPriority="high" />
            <div className="hours-badge"><span><Clock3 size={21} /></span><div><strong>Открыты каждый день</strong><small>С 09:00 до 21:00</small></div></div>
          </div>
        </section>
        <div className="benefits grid md:grid-cols-3" aria-label="Преимущества аптеки">
          {benefits.map(({ icon: Icon, title, text }) => <div className="benefit" key={title}>
            <span className="soft-icon"><Icon size={22} /></span><div><strong>{title}</strong><p>{text}</p></div>
          </div>)}
        </div>
      </div>
      <section className="site-width section services" id="services" aria-labelledby="services-heading">
        <div id="services-heading"><SectionIntro label="УСЛУГИ" title="Чем мы можем помочь" description="Выберите услугу и удобное время для визита в аптеку." /></div>
        <div className="service-grid grid md:grid-cols-3">
          {services.map(({ id, title, icon: Icon, image, alt, description, duration, price }) =>
            <article className="service-card" key={id} onClick={() => open(id)}>
              <div className="service-image"><img src={asset(image)} alt={alt} loading="lazy" /><span className="card-icon"><Icon size={21} /></span></div>
              <div className="service-copy">
                <h3>{title}</h3><p>{description}</p>
                <div className="service-meta"><strong>{price}</strong><span><Clock3 size={16} /> {duration} мин</span></div>
                <button type="button" className="button button-light" onClick={(event) => { event.stopPropagation(); open(id); }} aria-label={`Записаться: ${title}`}>Записаться</button>
              </div>
            </article>
          )}
        </div>
      </section>
      <section className="site-width section about" id="about">
        <div className="about-photo"><img alt="Команда аптеки «Листок» в светлом торговом зале" src={asset('about.webp')} loading="lazy" /></div>
        <div className="about-copy">
          <SectionIntro label="О НАС" title="Знакомая аптека по соседству" description="«Листок» — аптека для тех, кто ценит спокойное общение и понятные ответы. К нам удобно зайти за заказом, задать вопрос фармацевту или выбрать ежедневный уход." />
          <div className="about-points">{points.map(({icon: Icon,title,text}) => <div key={title}>
            <span className="soft-icon"><Icon size={20} /></span><div><h3>{title}</h3><p>{text}</p></div>
          </div>)}</div>
        </div>
      </section>
      <section className="reviews-band section" id="reviews">
        <div className="site-width">
          <SectionIntro label="ОТЗЫВЫ" title="Как проходит визит" description="Демонстрационные истории посетителей аптеки." />
          <div className="review-grid grid md:grid-cols-3">
            {reviews.map(review => <article className="review" key={review.name}>
              <div className="stars" aria-label="Оценка 5 из 5">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={17} fill="currentColor" aria-hidden="true" />)}</div>
              <p>«{review.text}»</p>
              <div className="review-person"><span className={`avatar ${review.color}`}>{review.initials}</span><div><strong>{review.name}</strong><small>{review.service}</small></div></div>
            </article>)}
          </div>
        </div>
      </section>
      <section className="site-width section" id="contacts">
        <div className="contact-panel">
          <div>
            <SectionIntro label="КОНТАКТЫ" title="Загляните в «Листок»" description="Адрес и контакты приведены для демонстрации." />
            <BookButton onClick={() => open()} />
          </div>
          <div className="contact-detail">
            <p><MapPin size={21} /><span><strong>Казань, ул. Садовая, 12</strong><small>Пример адреса аптеки</small></span></p>
            <p><Clock3 size={21} /><span><strong>Ежедневно, 09:00–21:00</strong><small>Демонстрационный график</small></span></p>
            <button type="button" className="contact-line" onClick={() => setContact('Телефон')}><Phone size={21} /><span><strong>+7 (000) 000-00-00</strong><small>Пример номера телефона</small></span></button>
            <div className="contact-actions">
              <button type="button" className="button button-light" onClick={() => setContact('WhatsApp')}><MessageCircle size={18} /> WhatsApp</button>
              <button type="button" className="button button-light" onClick={() => setContact('Telegram')}><Send size={18} /> Telegram</button>
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><div className="site-width footer-inner">
      <Brand /><p>© {currentYear} Листок. Демонстрационный сайт аптеки</p>
      <a href="#top">Наверх</a>
    </div></footer>
    {booking && <Booking initialService={booking.service} close={() => setBooking(null)} goHome={goHome} />}
    {contact && <Modal close={() => setContact('')} title={contact}>
      <p className="contact-note">На демонстрационном сайте этот канал связи не подключён. Вы можете попробовать онлайн-запись.</p>
      <BookButton onClick={() => { setContact(''); open(); }} />
    </Modal>}
  </>;
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
