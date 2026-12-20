// POST /api/login : vérifie le mot de passe admin.
import { isAdmin } from './_lib.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée' })
  if (!process.env.ADMIN_PASSWORD) return res.status(503).json({ error: 'Mot de passe admin non configuré sur Vercel' })
  if (isAdmin(req)) return res.status(200).json({ ok: true })
  await new Promise((r) => setTimeout(r, 800)) // ralentit les essais au hasard
  return res.status(401).json({ error: 'Mot de passe incorrect' })
}
