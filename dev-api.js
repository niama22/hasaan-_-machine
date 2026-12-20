// Pour le développement local seulement (npm run dev) : imite les fonctions /api de Vercel
// avec un dossier local `.local-data/`. Mot de passe : ADMIN_PASSWORD du fichier .env.local (sinon "admin").
import fs from 'node:fs'
import path from 'node:path'

export default function devApi() {
  const dir = path.resolve('.local-data')
  const file = path.join(dir, 'catalogue.json')
  const pw = () => process.env.ADMIN_PASSWORD || 'admin'
  const ok = (req) => (req.headers.authorization || '') === `Bearer ${pw()}`
  const send = (res, code, data) => {
    res.statusCode = code
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(data))
  }
  const body = (req) =>
    new Promise((r) => {
      const c = []
      req.on('data', (d) => c.push(d))
      req.on('end', () => r(Buffer.concat(c)))
    })

  return {
    name: 'dev-api',
    apply: 'serve',
    configureServer(server) {
      fs.mkdirSync(path.join(dir, 'photos'), { recursive: true })
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url, 'http://x')
        if (url.pathname.startsWith('/local-photos/')) {
          const f = path.join(dir, 'photos', path.basename(url.pathname))
          if (!fs.existsSync(f)) return send(res, 404, {})
          res.setHeader('Content-Type', 'image/jpeg')
          return fs.createReadStream(f).pipe(res)
        }
        if (url.pathname === '/admin') req.url = '/'
        if (!url.pathname.startsWith('/api/')) return next()
        const { CATALOGUE: _c, cleanMachine } = await server.ssrLoadModule('/api/_lib.js').catch(() => ({}))
        try {
          if (url.pathname === '/api/login') return ok(req) ? send(res, 200, { ok: true }) : send(res, 401, { error: 'Mot de passe incorrect' })
          if (url.pathname === '/api/machines' && req.method === 'GET')
            return send(res, 200, fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { machines: null })
          if (url.pathname === '/api/machines' && req.method === 'PUT') {
            if (!ok(req)) return send(res, 401, { error: 'Mot de passe incorrect' })
            const list = JSON.parse((await body(req)).toString()).machines || []
            const fix = (m) => {
              const c = cleanMachine({ ...m, images: (m.images || []).map((u) => u.replace(/^\/local-photos\//, 'https://local/')) })
              return { ...c, images: c.images.map((u) => u.replace(/^https:\/\/local\//, '/local-photos/')) }
            }
            const data = { machines: list.map(fix), updatedAt: new Date().toISOString() }
            fs.mkdirSync(dir, { recursive: true })
            fs.writeFileSync(file, JSON.stringify(data, null, 2))
            return send(res, 200, data)
          }
          if (url.pathname === '/api/upload' && req.method === 'POST') {
            if (!ok(req)) return send(res, 401, { error: 'Mot de passe incorrect' })
            fs.mkdirSync(path.join(dir, 'photos'), { recursive: true })
            const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`
            fs.writeFileSync(path.join(dir, 'photos', name), await body(req))
            return send(res, 200, { url: `/local-photos/${name}` })
          }
          send(res, 404, { error: 'not found' })
        } catch (e) {
          send(res, 500, { error: e.message })
        }
      })
    },
  }
}
