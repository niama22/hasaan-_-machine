// Chargement du catalogue : machines enregistrées depuis la page /admin (Vercel Blob),
// ou catalogue d'exemple tant que rien n'est enregistré.
import { useEffect, useState } from 'react'
import { sampleRows, categories } from './data.js'

const catIds = categories.map((c) => c.id)

/** "Vitesse: 800 | Moteur: 70 W" -> { Vitesse: '800', Moteur: '70 W' } (aussi une ligne par caractéristique) */
export function parseSpecs(s) {
  const out = {}
  for (const part of (s || '').split(/[|\n]/)) {
    const i = part.indexOf(':')
    if (i > 0) out[part.slice(0, i).trim()] = part.slice(i + 1).trim()
  }
  return out
}

/** { Vitesse: '800' } -> "Vitesse: 800\n…" (pour le formulaire admin) */
export const specsToText = (o) => Object.entries(o || {}).map(([k, v]) => `${k}: ${v}`).join('\n')

/** Ligne d'exemple (data.js) -> machine. */
function fromSample(r) {
  const num = parseInt((r.prix || '').replace(/[^\d]/g, ''), 10)
  return {
    id: r.id,
    category: catIds.includes(r.categorie) ? r.categorie : 'domestique',
    price: Number.isFinite(num) ? num : null,
    images: (r.photo || '').split(/[\s|]+/).filter(Boolean),
    status: r.statut || 'disponible',
    name: { fr: r.nom_fr, ar: r.nom_ar },
    tagline: { fr: r.description_fr, ar: r.description_ar },
    specs: { fr: parseSpecs(r.caracteristiques_fr), ar: parseSpecs(r.caracteristiques_ar) },
    credit: r.credit_photo || '',
  }
}

export const sampleMachines = sampleRows.map(fromSample)

/** Complète les champs vides (arabe -> français, etc.) pour l'affichage. */
export function forDisplay(m) {
  const both = (o) => ({ fr: o?.fr || o?.ar || '', ar: o?.ar || o?.fr || '' })
  const sp = m.specs || {}
  return {
    ...m,
    name: both(m.name),
    tagline: both(m.tagline),
    specs: {
      fr: Object.keys(sp.fr || {}).length ? sp.fr : sp.ar || {},
      ar: Object.keys(sp.ar || {}).length ? sp.ar : sp.fr || {},
    },
    images: m.images || [],
    image: (m.images || [])[0] || '',
  }
}

/** Lit le catalogue enregistré. Renvoie { machines, source: 'admin' | 'exemple' }. */
export async function fetchCatalogue({ fresh = false } = {}) {
  try {
    const res = await fetch(`/api/machines${fresh ? `?fresh=${Date.now()}` : ''}`, { cache: fresh ? 'no-store' : 'default' })
    const type = res.headers.get('content-type') || ''
    if (!res.ok || !type.includes('json')) throw new Error(`API ${res.status}`)
    const data = await res.json()
    if (Array.isArray(data.machines)) return { machines: data.machines, source: 'admin' }
  } catch (e) {
    console.info('Catalogue d’exemple utilisé :', e.message)
  }
  return { machines: sampleMachines, source: 'exemple' }
}

let cache = null

/** Hook du site public : { machines, loading, source } — les machines vendues ne sont pas affichées. */
export function useMachines() {
  const [state, setState] = useState(cache || { machines: [], loading: true })
  useEffect(() => {
    if (cache) return
    let alive = true
    fetchCatalogue().then((d) => {
      cache = { ...d, loading: false }
      if (alive) setState(cache)
    })
    return () => {
      alive = false
    }
  }, [])
  return { ...state, machines: state.machines.filter((m) => m.status !== 'vendu').map(forDisplay) }
}
