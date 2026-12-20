// Outils partagés des fonctions serveur (les fichiers qui commencent par _ ne sont pas des routes).
import { createHash, timingSafeEqual } from 'node:crypto'
import { get } from '@vercel/blob'

export const CATALOGUE = 'catalogue.json'

/** Vérifie le mot de passe admin envoyé dans l'en-tête Authorization: Bearer <mot de passe>. */
export function isAdmin(req) {
  const expected = process.env.ADMIN_PASSWORD
  if (!expected) return false
  const given = (req.headers.authorization || '').replace(/^Bearer\s+/i, '')
  const h = (s) => createHash('sha256').update(String(s)).digest()
  return given.length > 0 && timingSafeEqual(h(given), h(expected))
}

/** Lit le catalogue enregistré ; null s'il n'existe pas encore. */
export async function readCatalogue() {
  const r = await get(CATALOGUE, { access: 'public', useCache: false })
  if (!r) return null
  return await new Response(r.stream).json()
}

const str = (v, max = 300) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const CATS = ['domestique', 'industrielle', 'surjeteuse', 'brodeuse', 'vintage', 'pieces']
const STATUS = ['disponible', 'nouveau', 'promo', 'vendu']

function specs(o) {
  const out = {}
  if (o && typeof o === 'object') {
    for (const [k, v] of Object.entries(o).slice(0, 20)) {
      const key = str(k, 60)
      if (key) out[key] = str(v, 120)
    }
  }
  return out
}

/** Nettoie une machine reçue du navigateur avant de l'enregistrer. */
export function cleanMachine(m) {
  if (!m || typeof m !== 'object') return null
  const images = (Array.isArray(m.images) ? m.images : [])
    .map((u) => str(u, 500))
    .filter((u) => /^https:\/\//.test(u) || /^\/photos\/[\w.-]+$/.test(u))
    .slice(0, 12)
  const price = Number.isFinite(+m.price) && m.price !== null && m.price !== '' ? Math.max(0, Math.round(+m.price)) : null
  return {
    id: str(m.id, 80).replace(/[^\w-]/g, '') || `m${Date.now()}`,
    category: CATS.includes(m.category) ? m.category : 'domestique',
    price,
    images,
    status: STATUS.includes(m.status) ? m.status : 'disponible',
    name: { fr: str(m.name?.fr, 120), ar: str(m.name?.ar, 120) },
    tagline: { fr: str(m.tagline?.fr, 400), ar: str(m.tagline?.ar, 400) },
    specs: { fr: specs(m.specs?.fr), ar: specs(m.specs?.ar) },
    credit: str(m.credit, 200),
    updatedAt: str(m.updatedAt, 40) || new Date().toISOString(),
  }
}

/** Lit le corps brut d'une requête (pour l'envoi de photos). */
export async function readBody(req, limit) {
  const chunks = []
  let size = 0
  for await (const c of req) {
    size += c.length
    if (size > limit) throw Object.assign(new Error('too large'), { status: 413 })
    chunks.push(c)
  }
  return Buffer.concat(chunks)
}
