const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const Phone = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
  </svg>
)

export const WhatsApp = () => (
  <svg viewBox="0 0 24 24">
    <path d="M3 21l1.5-4.6A8.6 8.6 0 1 1 7.8 19.6z" {...S} />
    <path d="M8.6 8.2c.2-.5.5-.6.8-.6h.6l1 2.2-.8 1a5.6 5.6 0 0 0 3 3l1-.8 2.2 1v.6c0 .3-.1.6-.6.8-2.6 1.2-8.4-4.6-7.2-7.2z" fill="currentColor" />
  </svg>
)

export const Facebook = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6z" />
  </svg>
)

export const Instagram = () => (
  <svg viewBox="0 0 24 24">
    <rect x="3" y="3" width="18" height="18" rx="5" {...S} />
    <circle cx="12" cy="12" r="4.2" {...S} />
    <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
  </svg>
)

export const Globe = () => (
  <svg viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" {...S} />
    <ellipse cx="12" cy="12" rx="4" ry="9" {...S} />
    <path d="M3 12h18" {...S} />
  </svg>
)

export const Pin = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" {...S} />
    <circle cx="12" cy="9.5" r="2.5" {...S} />
  </svg>
)

export const Clock = () => (
  <svg viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" {...S} />
    <path d="M12 7v5l3 2" {...S} />
  </svg>
)

export const Close = () => (
  <svg viewBox="0 0 24 24">
    <path d="M6 6l12 12M18 6L6 18" {...S} strokeWidth="2" />
  </svg>
)

export const Arrow = () => (
  <svg viewBox="0 0 24 24">
    <path d="M5 12h14M13 6l6 6-6 6" {...S} strokeWidth="2" />
  </svg>
)

/* Icônes de services */
export const Cart = () => (
  <svg viewBox="0 0 24 24">
    <path d="M3 4h2l2.4 11h10.8L21 7H6.2" {...S} />
    <circle cx="9" cy="19.5" r="1.5" {...S} />
    <circle cx="17" cy="19.5" r="1.5" {...S} />
  </svg>
)
export const Wrench = () => (
  <svg viewBox="0 0 24 24">
    <path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 8-8M14.7 6.3L10 2 7 5l4.3 4.7M3 21l6-6" {...S} />
  </svg>
)
export const Needle = () => (
  <svg viewBox="0 0 24 24">
    <path d="M4 20L18 6" {...S} />
    <ellipse cx="19" cy="5" rx="1.6" ry="2.6" transform="rotate(45 19 5)" {...S} />
    <path d="M7 3c4 2 1 6 5 8s1 6 5 8" {...S} strokeDasharray="2 3" />
  </svg>
)
export const Spool = () => (
  <svg viewBox="0 0 24 24">
    <rect x="5" y="3" width="14" height="3" rx="1" {...S} />
    <rect x="5" y="18" width="14" height="3" rx="1" {...S} />
    <path d="M7 6v12M17 6v12M7 9h10M7 12h10M7 15h10" {...S} />
  </svg>
)
export const Truck = () => (
  <svg viewBox="0 0 24 24">
    <path d="M2 6h12v10H2zM14 10h4l3 3v3h-7" {...S} />
    <circle cx="6" cy="18" r="1.8" {...S} />
    <circle cx="17" cy="18" r="1.8" {...S} />
  </svg>
)
export const Graduate = () => (
  <svg viewBox="0 0 24 24">
    <path d="M2 9l10-5 10 5-10 5z" {...S} />
    <path d="M6 11v5c3 2.5 9 2.5 12 0v-5" {...S} />
  </svg>
)

export const Camera = () => (
  <svg viewBox="0 0 24 24">
    <path d="M4 8h3l2-3h6l2 3h3v11H4z" {...S} />
    <circle cx="12" cy="13" r="3.5" {...S} />
  </svg>
)
