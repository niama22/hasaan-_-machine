import { forwardRef, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Logo3D from './Logo3D.jsx'
import * as I from './Icons.jsx'
import { categories, formatPrice } from '../data.js'
import { useMachines } from '../catalogue.js'
import { brand, contact, waLink } from '../config.js'
import { useLang } from '../i18n.jsx'

const ease = [0.22, 1, 0.36, 1]
const tel = `tel:${contact.phone.replace(/\s/g, '')}`
const ext = { target: '_blank', rel: 'noreferrer' }

/** Apparition au défilement : le contenu reste visible par défaut ; seuls les blocs
 *  situés plus bas que l'écran au chargement sont animés quand on y arrive. */
function R({ as: Tag = 'div', d = 0, className = '', style, children, ...p }) {
  const ref = useRef(null)
  const [mode, setMode] = useState('')
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (el.getBoundingClientRect().top < window.innerHeight) return
    setMode('wait')
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setMode('in')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -30px 0px' }
    )
    io.observe(el)
    const safety = setTimeout(() => setMode('in'), 6000)
    return () => {
      io.disconnect()
      clearTimeout(safety)
    }
  }, [])
  return (
    <Tag ref={ref} className={`reveal ${mode} ${className}`} style={{ transitionDelay: mode === 'in' ? `${d}s` : undefined, ...style }} {...p}>
      {children}
    </Tag>
  )
}

function Wordmark() {
  return (
    <span className="wordmark" dir="ltr">
      <b>{brand.name}</b>
      <span>{brand.suffix}</span>
    </span>
  )
}

function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div className="lang" role="group" aria-label="Langue / اللغة">
      {[
        ['fr', 'FR'],
        ['ar', 'عربي'],
      ].map(([id, label]) => (
        <button key={id} className={lang === id ? 'on' : ''} aria-pressed={lang === id} onClick={() => setLang(id)}>
          {label}
        </button>
      ))}
    </div>
  )
}

/* ---------------- Barre de navigation ---------------- */
export function Navbar() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.classList.toggle('lock', open)
  }, [open])
  const links = [
    ['#catalogue', t.nav.catalogue],
    ['#services', t.nav.services],
    ['#contact', t.nav.contact],
  ]
  return (
    <header className={scrolled || open ? 'nav scrolled' : 'nav'}>
      <a href="#top" className="brand" aria-label={`${brand.name} ${brand.suffix}`} onClick={() => setOpen(false)}>
        <Logo3D size={44} />
        <Wordmark />
      </a>
      <nav className={open ? 'links open' : 'links'}>
        {links.map(([href, label]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="btn primary small nav-wa" href={waLink(t.hello)} {...ext}>
          <I.WhatsApp /> WhatsApp
        </a>
      </nav>
      <div className="nav-tools">
        <LangSwitch />
        <button className={open ? 'burger x' : 'burger'} aria-label={t.menu} aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

/* ---------------- Carte machine (inclinaison 3D au survol) ---------------- */
const MachineCard = forwardRef(function MachineCard({ m, onOpen, index }, ref) {
  const { lang, t } = useLang()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 200, damping: 18 })
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), { stiffness: 200, damping: 18 })
  const move = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const leave = () => {
    x.set(0)
    y.set(0)
  }
  const cat = categories.find((c) => c.id === m.category)
  return (
    <motion.article
      ref={ref}
      className={m.status === 'vendu' ? 'card sold' : 'card'}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45, delay: index * 0.04, ease }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      <button className="card-media" onClick={() => onOpen(m)} aria-label={`${t.see} ${m.name[lang]}`}>
        {m.image ? <img src={m.image} alt={m.name[lang]} loading="lazy" referrerPolicy="no-referrer" /> : <span className="no-photo"><I.Spool /></span>}
        <span className="tag">{cat?.[lang]}</span>
        {t.status[m.status] && <span className={`badge ${m.status}`}>{t.status[m.status]}</span>}
        {m.images.length > 1 && (
          <span className="photo-count">
            <I.Camera /> {m.images.length}
          </span>
        )}
      </button>
      <div className="card-body">
        <h3>{m.name[lang]}</h3>
        <p>{m.tagline[lang]}</p>
        <div className="card-foot">
          <span className="price">{formatPrice(m.price, lang)}</span>
          <button className="icon-btn" onClick={() => onOpen(m)} aria-label={`${t.details} ${m.name[lang]}`}>
            <I.Arrow />
          </button>
        </div>
      </div>
    </motion.article>
  )
})

/* ---------------- Galerie de photos (fiche machine) ---------------- */
function Gallery({ images, alt }) {
  const { t } = useLang()
  const track = useRef(null)
  const [i, setI] = useState(0)
  const go = (n) => {
    const el = track.current
    if (!el) return
    const k = Math.max(0, Math.min(images.length - 1, n))
    el.scrollTo({ left: k * el.clientWidth, behavior: 'smooth' })
  }
  const onScroll = (e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))
  const onKey = (e) => {
    if (e.key === 'ArrowRight') go(i + 1)
    if (e.key === 'ArrowLeft') go(i - 1)
  }
  if (!images.length) return <span className="no-photo"><I.Spool /></span>
  return (
    <div className="gallery" dir="ltr" onKeyDown={onKey}>
      <div className="g-track" ref={track} onScroll={onScroll} tabIndex={0} aria-label={alt}>
        {images.map((src, n) => (
          <div className="g-slide" key={src + n}>
            <img src={src} alt={`${alt} ${n + 1}/${images.length}`} referrerPolicy="no-referrer" loading={n ? 'lazy' : 'eager'} />
          </div>
        ))}
      </div>
      {images.length > 1 && (
        <>
          <button className="g-nav prev" onClick={() => go(i - 1)} disabled={i === 0} aria-label={t.prev}>
            <I.Arrow />
          </button>
          <button className="g-nav next" onClick={() => go(i + 1)} disabled={i === images.length - 1} aria-label={t.next}>
            <I.Arrow />
          </button>
          <span className="g-count">{i + 1} / {images.length}</span>
          <div className="g-thumbs">
            {images.map((src, n) => (
              <button key={src + n} className={n === i ? 'on' : ''} onClick={() => go(n)} aria-label={`${n + 1}`}>
                <img src={src} alt="" referrerPolicy="no-referrer" loading="lazy" />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

/* ---------------- Fenêtre détail ---------------- */
function MachineModal({ m, onClose }) {
  const { lang, t } = useLang()
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    document.body.classList.add('lock')
    return () => {
      window.removeEventListener('keydown', k)
      document.body.classList.remove('lock')
    }
  }, [onClose])
  const price = formatPrice(m.price, lang)
  return (
    <motion.div className="overlay" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={m.name[lang]}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 60 }}
        transition={{ duration: 0.45, ease }}
      >
        <button className="close" onClick={onClose} aria-label={t.close}>
          <I.Close />
        </button>
        <div className="modal-media">
          <Gallery images={m.images} alt={m.name[lang]} />
          {t.status[m.status] && <span className={`badge ${m.status}`}>{t.status[m.status]}</span>}
        </div>
        <div className="modal-body">
          <span className="tag inline">{categories.find((c) => c.id === m.category)?.[lang]}</span>
          <h3>{m.name[lang]}</h3>
          <p className="muted">{m.tagline[lang]}</p>
          <p className="big-price">{price}</p>
          {Object.keys(m.specs[lang]).length > 0 && <dl className="specs">
            {Object.entries(m.specs[lang]).map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>}
          <div className="modal-actions">
            <a className="btn wa" href={waLink(t.orderMsg(m.name[lang], price))} {...ext}>
              <I.WhatsApp /> {t.order}
            </a>
            <a className="btn ghost" href={tel}>
              <I.Phone /> <span dir="ltr">{contact.phone}</span>
            </a>
          </div>
          {m.credit && <p className="credit">{m.credit}</p>}
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ---------------- Accueil + Catalogue ---------------- */
export function Catalog() {
  const { lang, t } = useLang()
  const [cat, setCat] = useState('all')
  const [open, setOpen] = useState(null)
  const { machines, loading, source } = useMachines()
  const used = new Set(machines.map((m) => m.category))
  const cats = categories.filter((c) => c.id === 'all' || used.has(c.id))
  const list = cat === 'all' ? machines : machines.filter((m) => m.category === cat)
  return (
    <section className="catalog" id="catalogue">
      <div className="intro" id="top">
        <div className="intro-text" key={lang}>
          <R as="p" className="kicker">{t.tagline}</R>
          <R as="h1" d={0.08}>
            <span className="l1">{t.title1}</span>
            <span className="l2">{t.title2}</span>
          </R>
          <R as="p" className="lead" d={0.16}>{t.lead}</R>
          <R className="intro-cta" d={0.24}>
            <a href="#grille" className="btn primary">{t.ctaMachines}</a>
            <a href="#contact" className="btn ghost">{t.ctaContact}</a>
          </R>
          <R as="ul" className="perks" d={0.32}>
            {t.perks.map((p) => (
              <li key={p}>
                <i /> {p}
              </li>
            ))}
          </R>
        </div>
        <motion.div
          className="intro-logo"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease }}
        >
          <div className="glow" />
          <Logo3D size="100%" follow />
        </motion.div>
      </div>

      <div className="catalog-head" id="grille">
        <R as="h2">{t.catalogue}</R>
        <div className="filters" role="tablist">
          {cats.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={cat === c.id}
              className={cat === c.id ? 'chip active' : 'chip'}
              onClick={() => setCat(c.id)}
            >
              {cat === c.id && <motion.span layoutId="chip-bg" className="chip-bg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="chip-label">{c[lang]}</span>
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid" aria-busy="true">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="card skeleton" />
          ))}
        </div>
      ) : (
        <motion.div className="grid" layout>
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((m, i) => (
              <MachineCard key={m.id} m={m} index={i} onOpen={setOpen} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
      <p className="note">{source === 'exemple' ? t.noteSample : t.note}</p>

      <AnimatePresence>{open && <MachineModal m={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}

/* ---------------- Services ---------------- */
const serviceIcons = [I.Cart, I.Wrench, I.Spool, I.Needle]

export function Services() {
  const { t } = useLang()
  return (
    <section className="band services-band" id="services">
      <div className="section-head">
        <R as="h2">{t.servicesTitle}</R>
        <R as="p" d={0.1}>{t.servicesSub}</R>
      </div>
      <div className="services">
        {t.services.map(([title, d], i) => {
          const Icon = serviceIcons[i]
          return (
            <R key={i} className="service" d={i * 0.07}>
              <span className="service-icon"><Icon /></span>
              <h3>{title}</h3>
              <p>{d}</p>
            </R>
          )
        })}
      </div>
    </section>
  )
}

/* ---------------- Contact ---------------- */
function useChannels() {
  const { lang, t } = useLang()
  return [
    { id: 'phone', Icon: I.Phone, label: t.labels.phone, value: contact.phone, href: tel },
    { id: 'wa', Icon: I.WhatsApp, label: 'WhatsApp', value: contact.phone, href: waLink(t.hello) },
    { id: 'fb', Icon: I.Facebook, label: t.labels.facebook, value: contact.facebookLabel, href: contact.facebook },
    { id: 'ig', Icon: I.Instagram, label: t.labels.instagram, value: contact.instagramLabel, href: contact.instagram },
    { id: 'web', Icon: I.Globe, label: t.labels.website, value: contact.websiteLabel, href: contact.website },
    { id: 'map', Icon: I.Pin, label: t.labels.address, value: contact.address[lang], href: contact.maps },
  ].filter((c) => c.href)
}

export function Contact() {
  const { lang, t } = useLang()
  const rows = useChannels().filter((c) => !['phone', 'wa'].includes(c.id))
  const { machines } = useMachines()
  const send = (e) => {
    e.preventDefault()
    const f = new FormData(e.target)
    window.open(waLink(t.waMsg(f.get('name'), f.get('model'), f.get('msg') || '')), '_blank', 'noopener')
    e.target.reset()
  }
  return (
    <section className="band contact-band" id="contact">
      <div className="section-head">
        <R as="h2">{t.contactTitle}</R>
        <R as="span" className="live" d={0.1}>
          <i /> {contact.hours[lang]}
        </R>
      </div>

      <div className="contact-layout">
        <div className="contact-left">
          <R className="call-card">
            <p className="call-label">{t.callLabel(brand.owner)}</p>
            <a className="call-number" href={tel} dir="ltr">
              {contact.phone}
            </a>
            <div className="call-actions">
              <a className="btn wa" href={waLink(t.hello)} {...ext}>
                <I.WhatsApp /> WhatsApp
              </a>
              <a className="btn light" href={tel}>
                <I.Phone /> {t.call}
              </a>
            </div>
            <svg className="call-stitch" viewBox="0 0 400 120" aria-hidden>
              <path d="M-10 100 C 90 10, 200 130, 410 20" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 8" />
            </svg>
          </R>

          <div className="rows">
            {rows.map(({ id, Icon, label, value, href }, i) => (
              <R as="a" key={id} className="row" href={href} {...ext} d={0.1 + i * 0.08}>
                <span className="row-icon"><Icon /></span>
                <span className="row-text">
                  <small>{label}</small>
                  <b dir={id === 'map' ? undefined : 'ltr'}>{value}</b>
                </span>
                <span className="row-arrow"><I.Arrow /></span>
              </R>
            ))}
          </div>
        </div>

        <R as="form" className="form" onSubmit={send} d={0.15}>
          <h3>{t.formTitle}</h3>
          <p className="muted">{t.formSub}</p>
          <label htmlFor="c-name">{t.fName}</label>
          <input id="c-name" name="name" placeholder={t.fNamePh} autoComplete="name" required />
          <label htmlFor="c-model">{t.fModel}</label>
          <select id="c-model" name="model" defaultValue="">
            <option value="">{t.fModelPh}</option>
            {machines.filter((m) => m.status !== 'vendu').map((m) => (
              <option key={m.id}>{m.name[lang]}</option>
            ))}
          </select>
          <label htmlFor="c-msg">{t.fMsg}</label>
          <textarea id="c-msg" name="msg" rows="4" placeholder={t.fMsgPh} />
          <button className="btn primary wide" type="submit">
            <I.WhatsApp /> {t.send}
          </button>
        </R>
      </div>
    </section>
  )
}

/* ---------------- Pied de page + bouton WhatsApp flottant ---------------- */
export function Footer() {
  const { t } = useLang()
  const channels = useChannels()
  return (
    <footer className="footer">
      <div className="brand">
        <Logo3D size={40} />
        <Wordmark />
      </div>
      <div className="socials">
        {channels.map(({ id, Icon, label, href }) => (
          <a key={id} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label}>
            <Icon />
          </a>
        ))}
      </div>
      <span>
        © {new Date().getFullYear()} {brand.name} {brand.suffix} · {t.rights}
      </span>
    </footer>
  )
}

export function FloatingWhatsApp() {
  const { t } = useLang()
  return (
    <motion.a
      className="fab"
      href={waLink(t.hello)}
      {...ext}
      aria-label="WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 18 }}
    >
      <I.WhatsApp />
    </motion.a>
  )
}
