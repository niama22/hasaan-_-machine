// GET  /api/machines        -> catalogue public (mis en cache 5 s par Vercel)
// GET  /api/machines?fresh=1 -> sans cache (page admin)
// PUT  /api/machines        -> enregistre le catalogue complet (admin)
import { put, del } from '@vercel/blob'
import { CATALOGUE, isAdmin, readCatalogue, cleanMachine } from './_lib.js'

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const data = await readCatalogue()
      res.setHeader('Cache-Control', req.query.fresh ? 'no-store' : 'public, s-maxage=5, stale-while-revalidate=60')
      return res.status(200).json(data || { machines: null })
    }

    if (req.method === 'PUT') {
      if (!isAdmin(req)) return res.status(401).json({ error: 'Mot de passe incorrect' })
      const list = req.body?.machines
      if (!Array.isArray(list) || list.length > 500) return res.status(400).json({ error: 'Liste invalide' })
      const machines = list.map(cleanMachine).filter(Boolean)
      const old = await readCatalogue()
      const data = { machines, updatedAt: new Date().toISOString() }
      await put(CATALOGUE, JSON.stringify(data), {
        access: 'public',
        contentType: 'application/json',
        addRandomSuffix: false,
        allowOverwrite: true,
        cacheControlMaxAge: 60,
      })
      // Supprime du stockage les photos qui ne sont plus utilisées.
      const keep = new Set(machines.flatMap((m) => m.images))
      const gone = (old?.machines || []).flatMap((m) => m.images || []).filter((u) => /^https:\/\//.test(u) && !keep.has(u))
      if (gone.length) await del(gone).catch(() => {})
      return res.status(200).json(data)
    }

    res.setHeader('Allow', 'GET, PUT')
    return res.status(405).json({ error: 'Méthode non autorisée' })
  } catch (e) {
    console.error(e)
    return res.status(500).json({ error: 'Erreur serveur' })
  }
}
