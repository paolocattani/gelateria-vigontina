import { useEffect, useState } from 'react'

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Gelateria+Vigontina%2C+Via+Carpane%2C+14%2Fd%2C+35010+Vigonza+PD&query_place_id=ChIJ30aZfJjPfkcRjaLx2ZsHf88'
const PHONE_DISPLAY = '320 281 7272'
const PHONE_TEL = 'tel:+393202817272'
const WHATSAPP_URL = 'https://wa.me/393202817272?text=Ciao%2C%20vorrei%20informazioni'

const NAV = [
  { href: '#servizi', label: 'Servizi' },
  { href: '#galleria', label: 'Galleria' },
  { href: '#prezzi', label: 'Prezzi' },
  { href: '#faq', label: 'FAQ' },
  { href: '#recensioni', label: 'Recensioni' },
  { href: '#contatti', label: 'Contatti' },
]

const SERVICES = [
  { name: "Gelato artigianale", desc: "Gusti classici e stagionali, lavorati a mano ogni giorno." },
  { name: "Senza latte e senza glutine", desc: "Molti gusti senza latte e opzioni senza glutine, per tutti." },
  { name: "Torte gelato", desc: "Torte gelato per compleanni e ricorrenze, su ordinazione." },
  { name: "Dolci e monoporzioni", desc: "Torte classiche, monoporzioni e specialità della vetrina." }
]

// Listino di ESEMPIO: prezzi finti, da confermare col cliente
const PREZZI = [
  { name: "Cono o coppetta", price: "da 2,50" },
  { name: "Vaschetta da 500 g", price: "da 6,50" },
  { name: "Torta gelato su ordinazione", price: "da 25" },
  { name: "Monoporzioni", price: "da 3" }
]

// FAQ di ESEMPIO: risposte da confermare col cliente
const FAQS = [
  { q: "Avete gusti senza latte o senza glutine?", a: "Sì: molti gusti sono senza latte e ci sono opzioni senza glutine. Chiedici i gusti del giorno." },
  { q: "Fate torte gelato su ordinazione?", a: "Sì, prenotando con qualche giorno d'anticipo: chiamaci o scrivici su WhatsApp." },
  { q: "Dove siete e dove parcheggio?", a: "In Via Carpane 14/d a Vigonza: davanti al negozio c'è un grande parcheggio libero." },
  { q: "Quali sono gli orari?", a: "Gli orari possono variare con la stagione: chiamaci o scrivici su WhatsApp per sapere quando siamo aperti." }
]

// Galleria: foto di esempio, da sostituire con le foto vere
const GALLERY = [
  { src: "./gallery/gallery-1.jpg", alt: "Il banco dei gusti" },
  { src: "./gallery/gallery-2.jpg", alt: "Vaschetta di gelato al caramello" },
  { src: "./gallery/gallery-3.jpg", alt: "Gelato al cioccolato e pistacchio" }
]

function Badge() {
  return (
    <p className="rating">
      <strong>296</strong> recensioni su Google
    </p>
  )
}

function Nav() {
  return (
    <header className="nav">
      <a className="brand" href="#top">Gelateria Vigontina<span className="brand-sub"> Gelateria · Vigonza</span></a>
      <nav className="nav-links">
        {NAV.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        <a className="btn btn-gold" href={PHONE_TEL}>Ordina</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <img className="hero-img" src="./hero.jpg" alt="Bancone della gelateria con i gusti del giorno" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">Gelateria artigianale · Vigonza</p>
        <h1>Gelato fatto a mano, anche <em>senza latte</em>.</h1>
        <Badge />
        <div className="hero-cta">
          <a className="btn btn-gold" href={PHONE_TEL}>Ordina</a>
          <a className="btn btn-ghost" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Scrivici su WhatsApp</a>

          <a className="btn btn-ghost" href={MAPS_URL} target="_blank" rel="noreferrer">Trovaci su Google Maps</a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section" id="servizi">
      <div className="section-head">
        <p className="eyebrow">Servizi</p>
        <h2>Cosa trovi da noi</h2>
      </div>
      <div className="grid">
        {SERVICES.map((s) => (
          <article className="card" key={s.name}>
            <h3>{s.name}</h3>
            <p>{s.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Prices() {
  return (
    <section className="section" id="prezzi">
      <div className="section-head">
        <p className="eyebrow">Prezzi</p>
        <h2>Il listino</h2>
      </div>
      <div className="prezzi">
        {PREZZI.map((p) => (
          <div className="prezzo-row" key={p.name}>
            <span>{p.name}</span>
            <span className="prezzo-dots" aria-hidden="true" />
            <span className="prezzo-val">€ {p.price}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="section" id="faq">
      <div className="section-head">
        <p className="eyebrow">FAQ</p>
        <h2>Domande frequenti</h2>
      </div>
      <div className="faq">
        {FAQS.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Gallery() {
  const [open, setOpen] = useState(-1)
  const [visibili, setVisibili] = useState(6)
  useEffect(() => {
    const onKey = (e) => {
      if (open < 0) return
      if (e.key === 'Escape') setOpen(-1)
      else if (e.key === 'ArrowRight') setOpen((open + 1) % GALLERY.length)
      else if (e.key === 'ArrowLeft') setOpen((open + GALLERY.length - 1) % GALLERY.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])
  return (
    <section className="section" id="galleria">
      <div className="section-head">
        <p className="eyebrow">Galleria</p>
        <h2>La gelateria</h2>
      </div>
      <div className="gallery-grid">
        {GALLERY.slice(0, visibili).map((g, i) => (
          <button key={g.src} className="gallery-item" onClick={() => setOpen(i)} aria-label={g.alt}>
            <img src={g.src} alt={g.alt} loading="lazy" />
          </button>
        ))}
      </div>
      {visibili < GALLERY.length && (
        <div className="gallery-more">
          <button className="btn btn-ghost" onClick={() => setVisibili(v => v + 6)}>Mostra altre foto</button>
        </div>
      )}
      {open >= 0 && (
        <div className="lightbox" onClick={() => setOpen(-1)}>
          <button className="lightbox-close" aria-label="Chiudi" onClick={() => setOpen(-1)}>×</button>
          <img src={GALLERY[open].src} alt={GALLERY[open].alt} onClick={(e) => e.stopPropagation()} />
          <p className="lightbox-caption" onClick={(e) => e.stopPropagation()}>{GALLERY[open].alt}</p>
          <div className="lightbox-nav" onClick={(e) => e.stopPropagation()}>
            <button aria-label="Precedente" onClick={() => setOpen((open + GALLERY.length - 1) % GALLERY.length)}>‹</button>
            <button aria-label="Successiva" onClick={() => setOpen((open + 1) % GALLERY.length)}>›</button>
          </div>
        </div>
      )}
    </section>
  )
}

// Recensioni vere dalla scheda Google (4,3 / 296). Testi reali, nomi di battesimo.
const REVIEWS = [
  { name: "Jörg", stars: 5, text: "Ottimo gelato, anche senza latte! Anche senza glutine. Tutto fatto a mano. Mi piace venire ancora e ancora!" },
  { name: "Nicola", stars: 4, text: "Buona la varietà dei gusti, di cui molti senza latte (cosa molto apprezzabile!). Gelato buono e personale cortese. Il locale si affaccia su un grande parcheggio libero." }
]

function Reviews() {
  return (
    <section className="section reviews" id="recensioni">
      <img className="tools-img" src="./gallery/gallery-3.jpg" alt="Gelato al cioccolato e pistacchio della vetrina" />
      <div className="reviews-text">
        <p className="eyebrow">Recensioni</p>
        <h2>296 recensioni su Google.<br/>Gusti per tutti, anche senza latte.</h2>
        <p className="muted">Recensioni vere dei clienti, visibili sulla scheda Google della gelateria.</p>
        <span className="review-google">4,3 su Google · 296 recensioni</span>
        <a className="btn btn-ghost" href={MAPS_URL} target="_blank" rel="noreferrer">Leggi le recensioni</a>
      </div>
      <div className="reviews-grid">
        {REVIEWS.map((r) => (
          <figure className="review-card" key={r.name}>
            <span className="review-stars" aria-label={r.stars + ' stelle su 5'}>{'★'.repeat(r.stars)}<span className="dim">{'★'.repeat(5 - r.stars)}</span></span>
            <blockquote>“{r.text}”</blockquote>
            <figcaption>{r.name} · recensione su Google</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section" id="contatti">
      <div className="section-head">
        <p className="eyebrow">Contatti</p>
        <h2>Passa, chiamaci, ordina</h2>
      </div>
      <div className="grid contact-grid">
        <article className="card">
          <h3>Orari</h3>
          <p>Orari in aggiornamento:<br/>chiamaci o scrivici su WhatsApp per sapere quando siamo aperti</p>
        </article>
        <article className="card">
          <h3>Telefono</h3>
          <p><a href={PHONE_TEL}>{PHONE_DISPLAY}</a></p>
          <p>WhatsApp: <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">Scrivici su WhatsApp</a></p>

          <p><a href={MAPS_URL} target="_blank" rel="noreferrer">Apri su Google Maps</a></p>
        </article>
        <article className="card">
          <h3>Dove siamo</h3>
          <p>Via Carpane 14/d<br />35010 Vigonza (PD)</p>
        </article>
      </div>
      <div className="footer-cta">
        <p>Passa a prendere il gelato o chiamaci per info, gusti del giorno e torte su ordinazione.</p>
        <a className="btn btn-gold" href={PHONE_TEL}>Ordina</a>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Prices />
        <Faq />
        <Reviews />
        <Contact />
      </main>
      <footer className="footer">
        <p>Gelateria Vigontina · Via Carpane 14/d, 35010 Vigonza (PD) · <a href={PHONE_TEL}>{PHONE_DISPLAY}</a></p>
        <p>P.IVA e dati fiscali si aggiungono con il cliente · Sito demo</p>
      </footer>
    </>
  )
}
