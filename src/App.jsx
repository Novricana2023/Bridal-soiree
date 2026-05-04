import { useEffect, useRef, useState } from 'react'
import './App.css'

import heroCover from '@images/cover-photo-1.jpeg'
import themePhoto from '@images/theme-photo.jpeg'
import outfitInspirationVideo from '@videos/Outfit-inspiration.mp4?url'
import locationVideo from '@videos/location video.mp4?url'
import lotaVenue1 from '@images/lota-1.jpeg'
import lotaVenue2 from '@images/lota-2.jpeg'
import lotaVenue3 from '@images/lota 3.jpeg'

const EXCLUDE_FROM_GRID = new Set(['theme-photo.jpeg', 'cover-photo-1.jpeg'])

const LOTA_VENUE_PHOTOS = [
  { id: 'lota-1', src: lotaVenue1, alt: 'Stories by Lota — interior view one' },
  { id: 'lota-2', src: lotaVenue2, alt: 'Stories by Lota — interior view two' },
  { id: 'lota-3', src: lotaVenue3, alt: 'Stories by Lota — interior view three' },
]

function basenameFromModuleUrl(url) {
  const clean = url.split('?')[0].replace(/\\/g, '/')
  return clean.split('/').pop() || ''
}

function extractTrailingNumber(name) {
  const m = name.match(/(\d+)\.jpeg$/i)
  return m ? parseInt(m[1], 10) : 0
}

function gridSortKey(name) {
  const lower = name.toLowerCase()
  if (lower.startsWith('sample-image-')) return [0, extractTrailingNumber(name)]
  if (lower === '21.jpeg') return [1, 0]
  if (lower.startsWith('sample-outfit-')) return [2, extractTrailingNumber(name)]
  if (lower.startsWith('sample-outfot-')) return [3, extractTrailingNumber(name)]
  return [9, 0]
}

function isGridImageFile(name) {
  if (EXCLUDE_FROM_GRID.has(name)) return false
  return (
    /^sample-image-\d+\.jpeg$/i.test(name) ||
    /^21\.jpeg$/i.test(name) ||
    /^sample-outfit-\d+\.jpeg$/i.test(name) ||
    /^sample-outfot-\d+\.jpeg$/i.test(name)
  )
}

const gridModules = import.meta.glob('@images/*.jpeg', { eager: true, import: 'default' })

const outfitGridImages = Object.entries(gridModules)
  .map(([path, src]) => {
    const name = basenameFromModuleUrl(path)
    return { name, src }
  })
  .filter(({ name }) => isGridImageFile(name))
  .sort((a, b) => {
    const [ga, na] = gridSortKey(a.name)
    const [gb, nb] = gridSortKey(b.name)
    if (ga !== gb) return ga - gb
    return na - nb
  })

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'location', label: 'Location' },
  { id: 'inspiration', label: 'Outfits & Palette' },
  { id: 'gifting', label: 'Gifting' },
  { id: 'rsvp', label: 'RSVP' },
  { id: 'contact', label: 'Contact' },
]

const GIFTING_KITCHEN_IMAGE =
  'https://images.pexels.com/photos/27663145/pexels-photo-27663145.jpeg?auto=compress&cs=tinysrgb&w=1920'

function useSectionReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const unlock = () => setVisible(true)

    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) unlock()
        }
      },
      {
        // Tall sections (e.g. long outfit grids) could stay below 12% visible on large screens — never unlocking.
        threshold: 0,
        rootMargin: '180px 0px 180px 0px',
      },
    )

    obs.observe(el)

    const inViewNow = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.visualViewport?.height ?? window.innerHeight
      return rect.bottom > 32 && rect.top < vh - 32
    }
    if (inViewNow()) unlock()

    return () => obs.disconnect()
  }, [])

  return { ref, visible }
}

function Section({ id, className = '', children }) {
  const { ref, visible } = useSectionReveal()
  return (
    <section
      id={id}
      ref={ref}
      className={`section ${visible ? 'section--visible' : ''} ${className}`.trim()}
    >
      {children}
    </section>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollToId = (sectionId) => {
    setMenuOpen(false)
    const el = document.getElementById(sectionId)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <button type="button" className="site-logo" onClick={() => scrollToId('home')}>
            Novie’s
          </button>
          <button
            type="button"
            className={`nav-toggle ${menuOpen ? 'nav-toggle--open' : ''}`}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`} aria-label="Primary">
            <ul className="site-nav__list">
              {NAV_LINKS.map(({ id, label }) => (
                <li key={id}>
                  <button type="button" className="site-nav__link" onClick={() => scrollToId(id)}>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="section section--visible section--flush">
          <div className="hero">
            <img className="hero__bg" src={heroCover} alt="" width={1920} height={1080} decoding="async" />
            <div className="hero__overlay" aria-hidden />
            <div className="hero__content">
              <h1 className="hero__title">Novie’s Bridal Soirée</h1>
              <p className="hero__subtitle">A celebration of love, sisterhood, and new beginnings</p>
              <p className="hero__date">10th October</p>
              <p className="hero__body">
                This is an intimate gathering of close family, aunties, and dear friends — a beautiful space to
                share wisdom, laughter, and love as we prepare for this new chapter. A day to celebrate, connect,
                and pour into one another.
              </p>
            </div>
          </div>
        </section>

        <Section id="location">
          <div className="shell">
            <h2 className="section-title">Location</h2>
            <div className="media-card media-card--video">
              <video
                className="media-card__video"
                src={locationVideo}
                autoPlay
                muted
                loop
                playsInline
                controls
              />
            </div>
            <p className="location-gallery__intro">A glimpse of the space at Stories by Lota</p>
            <div className="location-gallery">
              {LOTA_VENUE_PHOTOS.map(({ id, src, alt }) => (
                <figure key={id} className="location-gallery__cell">
                  <img src={src} alt={alt} loading="lazy" decoding="async" />
                </figure>
              ))}
            </div>
            <div className="location-copy">
              <h3 className="location-copy__title">Stories by Lota</h3>
              <p className="location-copy__text">
                A serene and intimate space located in Area 43 — the perfect setting for a warm, elegant, and
                meaningful gathering.
              </p>
            </div>
          </div>
        </Section>

        <Section id="inspiration">
          <div className="shell">
            <h2 className="section-title">Inspiration outfits & color palette</h2>
            <p className="section-lead">
              A gentle guide to the day’s tones and dressing — soft, luminous, and true to you.
            </p>
            <div className="inspiration-stack">
              <figure className="media-card media-card--image">
                <img
                  src={themePhoto}
                  alt="Color mood board for the soirée"
                  loading="eager"
                  decoding="async"
                  className="media-card__img"
                />
              </figure>
              <div className="palette-card">
                <h3 className="palette-card__title">This is our color palette: Tequila Sunrise</h3>
                <p className="palette-card__text">
                  Named after the sunrise-hued cocktail, this palette layers warm peach, soft coral, blush rose, and a
                  glimmer of golden amber — like morning light across glass. It keeps the room bright and cohesive while
                  leaving plenty of room for your own sparkle. Think sunset warmth, never loud: elegant, joyful, and
                  unmistakably celebratory.
                </p>
              </div>
              <h3 className="subsection-title">Outfit inspiration</h3>
              <div className="media-card media-card--video">
                <video
                  className="media-card__video"
                  src={outfitInspirationVideo}
                  controls
                  playsInline
                  preload="metadata"
                />
              </div>
              <p className="inspiration-intro">
                Think soft glam, elegance, and effortless beauty. This is a day to show up radiant, confident, and
                beautifully you.
              </p>
              <div className="outfit-grid">
                {outfitGridImages.map(({ name, src }) => (
                  <figure key={name} className="outfit-grid__cell">
                    <img src={src} alt="" loading="lazy" />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section id="gifting">
          <div className="shell shell--narrow">
            <h2 className="section-title">Gifting</h2>
            <figure className="gift-hero">
              <img
                src={GIFTING_KITCHEN_IMAGE}
                alt="Warm kitchen shelves with jars and teaware"
                loading="lazy"
                decoding="async"
                width={1920}
                height={1280}
              />
              <figcaption className="gift-hero__credit">
                Photo:{' '}
                <a href="https://www.pexels.com/photo/home-kitchen-items-interior-tea-jars-teapots-27663145/">
                  Jakub Zerdzicki on Pexels
                </a>
              </figcaption>
            </figure>
            <div className="prose prose--soft">
              <p>
                We believe in the beauty of women coming together to build a home with love 🤍
                <br />
                If you feel led, you’re welcome to be part of our kitchen gifting — either individually or by joining
                others.
              </p>
              <p>There is absolutely no obligation — your presence alone means everything.</p>
            </div>
            <article className="gift-card">
              <h3 className="gift-card__title">Kitchen Support Group 🍳</h3>
              <p className="gift-card__text">
                A group for anyone who would love to contribute towards building a warm and beautiful kitchen space for
                Novricana.
              </p>
              <a
                className="btn btn--primary"
                href="https://chat.whatsapp.com/KlNElava11gKMWylM5GV7G"
                target="_blank"
                rel="noopener noreferrer"
              >
                Join via WhatsApp
              </a>
            </article>
          </div>
        </Section>

        <Section id="rsvp">
          <div className="shell shell--narrow">
            <div className="rsvp-card">
              <h2 className="section-title section-title--plain">RSVP</h2>
              <p className="rsvp-card__text">Kindly confirm your attendance</p>
              <a
                className="btn btn--primary btn--large"
                href="https://docs.google.com/forms/d/e/1FAIpQLSc68Cx3mKUH4kpIfNLiU86s56KbmcNYC5oNWX_6f7pesTZFxQ/viewform?usp=publish-editor"
                target="_blank"
                rel="noopener noreferrer"
              >
                RSVP 💌
              </a>
            </div>
          </div>
        </Section>

        <Section id="contact">
          <div className="shell shell--narrow">
            <h2 className="section-title">Contact</h2>
            <p className="contact-lead">For any questions or assistance, feel free to reach out 🤍</p>
            <div className="contact-lines">
              <p className="contact-lines__label">Phone</p>
              <p className="contact-lines__value">+265 999 557 265</p>
              <p className="contact-lines__value">+265 999 668 777</p>
            </div>
          </div>
        </Section>
      </main>

      <footer className="site-footer">
        <p>Novie’s Bridal Soirée · With love</p>
      </footer>
    </>
  )
}
