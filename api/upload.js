// POST /api/upload (admin) : corps = image JPEG/PNG/WebP déjà réduite par le navigateur.
import { put } from '@vercel/blob'
import { isAdmin, readBody } from './_lib.js'

export const config = { api: { bodyParser: false } }

const TYPES = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée' })
  if (!isAdmin(req)) return res.status(401).json({ error: 'Mot de passe incorrect' })
  const type = (req.headers['content-type'] || '').split(';')[0]
  if (!TYPES[type]) return res.status(415).json({ error: 'Format de photo non accepté' })
  try {
    const body = await readBody(req, 4 * 1024 * 1024)
    const name = `photos/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${TYPES[type]}`
    const blob = await put(name, body, { access: 'public', contentType: type, addRandomSuffix: false })
    return res.status(200).json({ url: blob.url })
  } catch (e) {
    console.error(e)
    return res.status(e.status || 500).json({ error: e.status === 413 ? 'Photo trop lourde' : 'Envoi impossible' })
  }
}
