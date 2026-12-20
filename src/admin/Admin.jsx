// Page d'administration : /admin
// Hassan s'y connecte avec son mot de passe pour ajouter, modifier, vendre ou supprimer des machines.
import { useEffect, useMemo, useRef, useState } from 'react'
import { categories, formatPrice } from '../data.js'
import { fetchCatalogue, parseSpecs, specsToText } from '../catalogue.js'
import { useLang } from '../i18n.jsx'
import * as I from '../components/Icons.jsx'
import './admin.css'

const T = {
  fr: {
    space: 'Espace gestion',
    password: 'Mot de passe',
    login: 'Se connecter',
    wrong: 'Mot de passe incorrect',
    noServer: 'La gestion fonctionne seulement sur le site en ligne (Vercel).',
    logout: 'Déconnexion',
    viewSite: 'Voir le site',
    add: 'Ajouter une machine',
    search: 'Rechercher…',
    tabs: { sale: 'En vente', sold: 'Vendues', all: 'Toutes' },
    sample: 'Ce sont les machines d’exemple. Modifiez-les, supprimez-les ou ajoutez les vôtres : dès le premier enregistrement, le site affiche votre catalogue.',
    empty: 'Aucune machine ici.',
    edit: 'Modifier',
    sold: 'Vendue',
    resell: 'Remettre en vente',
    del: 'Supprimer',
    confirmDel: (n) => `Supprimer « ${n} » ? Ses photos seront effacées.`,
    cancel: 'Annuler',
    yes: 'Oui, supprimer',
    newMachine: 'Nouvelle machine',
    editMachine: 'Modifier la machine',
    photos: 'Photos',
    photosHelp: 'La 1re photo s’affiche sur la carte. Touchez « Principale » pour changer.',
    addPhotos: 'Ajouter des photos',
    main: 'Principale',
    setMain: '1re photo',
    name: 'Nom de la machine',
    namePh: 'ex. Juki DDL-8700',
    category: 'Catégorie',
    price: 'Prix (DH)',
    pricePh: 'Vide = prix sur demande',
    status: 'Statut',
    statuses: { disponible: 'Disponible', nouveau: 'Nouveau', promo: 'Promo', vendu: 'Vendue' },
    desc: 'Description courte',
    descPh: 'ex. Point droit rapide, moteur silencieux.',
    specs: 'Caractéristiques (une par ligne)',
    specsPh: 'Vitesse: 5000 pts/min\nMoteur: Servo 550 W\nTable: Incluse',
    arabic: 'Version arabe (facultatif)',
    arabicHelp: 'Si vide, le site affiche le texte français en arabe aussi.',
    save: 'Enregistrer',
    saving: 'Enregistrement…',
    uploading: (i, n) => `Envoi des photos ${i}/${n}…`,
    saved: 'Enregistré ✓ Visible sur le site.',
    needName: 'Écrivez le nom de la machine.',
    error: 'Erreur : ',
    count: (n) => `${n} machine${n > 1 ? 's' : ''}`,
    noPrice: 'Prix sur demande',
  },
  ar: {
    space: 'فضاء التسيير',
    password: 'كلمة السر',
    login: 'دخول',
    wrong: 'كلمة السر غير صحيحة',
    noServer: 'التسيير يعمل فقط على الموقع المنشور (Vercel).',
    logout: 'خروج',
    viewSite: 'عرض الموقع',
    add: 'إضافة آلة',
    search: 'بحث…',
    tabs: { sale: 'للبيع', sold: 'مُباعة', all: 'الكل' },
    sample: 'هذه آلات تجريبية. عدّلها أو احذفها أو أضف آلاتك: بعد أول حفظ، يعرض الموقع الكتالوج الخاص بك.',
    empty: 'لا توجد آلات هنا.',
    edit: 'تعديل',
    sold: 'تم البيع',
    resell: 'إعادة للبيع',
    del: 'حذف',
    confirmDel: (n) => `حذف « ${n} »؟ ستُحذف صورها أيضاً.`,
    cancel: 'إلغاء',
    yes: 'نعم، احذف',
    newMachine: 'آلة جديدة',
    editMachine: 'تعديل الآلة',
    photos: 'الصور',
    photosHelp: 'الصورة الأولى تظهر في الكتالوج. اضغط « رئيسية » للتغيير.',
    addPhotos: 'إضافة صور',
    main: 'رئيسية',
    setMain: 'الأولى',
    name: 'اسم الآلة',
    namePh: 'مثال: Juki DDL-8700',
    category: 'الفئة',
    price: 'الثمن (درهم)',
    pricePh: 'فارغ = السعر عند الطلب',
    status: 'الحالة',
    statuses: { disponible: 'متوفرة', nouveau: 'جديد', promo: 'تخفيض', vendu: 'مُباعة' },
    desc: 'وصف قصير',
    descPh: 'مثال: غرزة مستقيمة سريعة، محرك صامت.',
    specs: 'المميزات (واحدة في كل سطر)',
    specsPh: 'السرعة: 5000 غرزة/د\nالمحرك: سيرفو 550 واط',
    arabic: 'النسخة العربية (اختياري)',
    arabicHelp: 'إذا تُركت فارغة، يعرض الموقع النص الفرنسي.',
    save: 'حفظ',
    saving: 'جارٍ الحفظ…',
    uploading: (i, n) => `إرسال الصور ${i}/${n}…`,
    saved: 'تم الحفظ ✓ ظاهر على الموقع.',
    needName: 'اكتب اسم الآلة.',
    error: 'خطأ: ',
    count: (n) => `${n} آلة`,
    noPrice: 'السعر عند الطلب',
  },
}

const KEY = 'hm-admin'
const getPw = () => {
  try {
    return sessionStorage.getItem(KEY) || ''
  } catch {
    return ''
  }
}
const setPw = (v) => {
  try {
    v ? sessionStorage.setItem(KEY, v) : sessionStorage.removeItem(KEY)
  } catch {}
}

async function api(path, pw, opts = {}) {
  const res = await fetch(path, { ...opts, headers: { ...(opts.headers || {}), Authorization: `Bearer ${pw}` } })
  const type = res.headers.get('content-type') || ''
  if (!type.includes('json')) throw Object.assign(new Error('no-server'), { status: 0 })
  const data = await res.json()
  if (!res.ok) throw Object.assign(new Error(data.error || res.statusText), { status: res.status })
  return data
}

/** Réduit une photo du téléphone (max 1600 px, JPEG) avant l'envoi. */
async function shrink(file, max = 1600) {
  let img
  try {
    img = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    img = await new Promise((ok, ko) => {
      const i = new Image()
      i.onload = () => ok(i)
      i.onerror = ko
      i.src = URL.createObjectURL(file)
    })
  }
  const k = Math.min(1, max / Math.max(img.width, img.height))
  const c = document.createElement('canvas')
  c.width = Math.round(img.width * k)
  c.height = Math.round(img.height * k)
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
  return await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.82))
}

const slug = (s) =>
  (s || 'machine')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'machine'

/* ---------------- Connexion ---------------- */
function Login({ onOk, a }) {
  const [pw, setVal] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setErr('')
    try {
      await api('/api/login', pw, { method: 'POST' })
      setPw(pw)
      onOk(pw)
    } catch (x) {
      setErr(x.message === 'no-server' ? a.noServer : x.status === 401 ? a.wrong : x.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="adm-login">
      <form onSubmit={submit} className="adm-card">
        <img src="/logo.svg" alt="" width="56" height="56" />
        <h1>Hassan Machines</h1>
        <p className="adm-muted">{a.space}</p>
        <label htmlFor="adm-pw">{a.password}</label>
        <input id="adm-pw" type="password" autoComplete="current-password" value={pw} onChange={(e) => setVal(e.target.value)} required autoFocus />
        {err && <p className="adm-err">{err}</p>}
        <button className="adm-btn primary wide" disabled={busy}>
          {busy ? '…' : a.login}
        </button>
      </form>
    </div>
  )
}

/* ---------------- Formulaire machine ---------------- */
const emptyMachine = () => ({
  id: '',
  category: 'domestique',
  price: null,
  images: [],
  status: 'nouveau',
  name: { fr: '', ar: '' },
  tagline: { fr: '', ar: '' },
  specs: { fr: {}, ar: {} },
  credit: '',
})

function Editor({ machine, a, lang, onCancel, onSave }) {
  const m = machine || emptyMachine()
  const [photos, setPhotos] = useState(() => m.images.map((url) => ({ url, preview: url })))
  const [f, setF] = useState({
    nameFr: m.name.fr || '',
    nameAr: m.name.ar || '',
    category: m.category,
    price: m.price ?? '',
    status: m.status,
    descFr: m.tagline.fr || '',
    descAr: m.tagline.ar || '',
    specsFr: specsToText(m.specs.fr),
    specsAr: specsToText(m.specs.ar),
  })
  const [busy, setBusy] = useState('')
  const [err, setErr] = useState('')
  const fileRef = useRef(null)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  useEffect(() => () => photos.forEach((p) => p.file && URL.revokeObjectURL(p.preview)), []) // eslint-disable-line

  const addFiles = (e) => {
    const files = [...e.target.files].filter((x) => x.type.startsWith('image/'))
    setPhotos((p) => [...p, ...files.map((file) => ({ file, preview: URL.createObjectURL(file) }))].slice(0, 12))
    e.target.value = ''
  }
  const move = (i) => setPhotos((p) => [p[i], ...p.filter((_, k) => k !== i)])
  const remove = (i) => setPhotos((p) => p.filter((_, k) => k !== i))

  const submit = async (e) => {
    e.preventDefault()
    if (!f.nameFr.trim() && !f.nameAr.trim()) return setErr(a.needName)
    setErr('')
    try {
      const pending = photos.filter((p) => p.file)
      const urls = []
      let n = 0
      for (const p of photos) {
        if (!p.file) {
          urls.push(p.url)
          continue
        }
        n++
        setBusy(a.uploading(n, pending.length))
        const blob = await shrink(p.file)
        const { url } = await onSave.upload(blob)
        urls.push(url)
      }
      setBusy(a.saving)
      const price = String(f.price).replace(/[^\d]/g, '')
      await onSave({
        ...m,
        id: m.id || `${slug(f.nameFr || f.nameAr)}-${Date.now().toString(36).slice(-4)}`,
        category: f.category,
        price: price ? +price : null,
        images: urls,
        status: f.status,
        name: { fr: f.nameFr.trim(), ar: f.nameAr.trim() },
        tagline: { fr: f.descFr.trim(), ar: f.descAr.trim() },
        specs: { fr: parseSpecs(f.specsFr), ar: parseSpecs(f.specsAr) },
        updatedAt: new Date().toISOString(),
      })
    } catch (x) {
      setErr(a.error + x.message)
      setBusy('')
    }
  }

  return (
    <div className="adm-sheet" role="dialog" aria-modal="true">
      <form className="adm-form" onSubmit={submit}>
        <header className="adm-sheet-head">
          <button type="button" className="adm-icon" onClick={onCancel} aria-label={a.cancel}>
            <I.Close />
          </button>
          <h2>{machine ? a.editMachine : a.newMachine}</h2>
        </header>

        <section>
          <h3>{a.photos}</h3>
          <p className="adm-muted small">{a.photosHelp}</p>
          <div className="adm-photos">
            {photos.map((p, i) => (
              <div key={p.preview} className={i === 0 ? 'adm-photo main' : 'adm-photo'}>
                <img src={p.preview} alt="" />
                {i === 0 ? (
                  <span className="adm-cover">{a.main}</span>
                ) : (
                  <button type="button" className="adm-setmain" onClick={() => move(i)}>
                    {a.setMain}
                  </button>
                )}
                <button type="button" className="adm-x" onClick={() => remove(i)} aria-label={a.del}>
                  <I.Close />
                </button>
              </div>
            ))}
            {photos.length < 12 && (
              <button type="button" className="adm-addphoto" onClick={() => fileRef.current?.click()}>
                <I.Camera />
                <span>{a.addPhotos}</span>
              </button>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={addFiles} />
        </section>

        <section className="adm-fields">
          <label htmlFor="f-name">{a.name} *</label>
          <input id="f-name" dir="auto" value={f.nameFr} onChange={set('nameFr')} placeholder={a.namePh} />

          <div className="adm-2">
            <div>
              <label htmlFor="f-cat">{a.category}</label>
              <select id="f-cat" value={f.category} onChange={set('category')}>
                {categories
                  .filter((c) => c.id !== 'all')
                  .map((c) => (
                    <option key={c.id} value={c.id}>
                      {c[lang]}
                    </option>
                  ))}
              </select>
            </div>
            <div>
              <label htmlFor="f-price">{a.price}</label>
              <input id="f-price" inputMode="numeric" value={f.price} onChange={set('price')} placeholder={a.pricePh} />
            </div>
          </div>

          <label>{a.status}</label>
          <div className="adm-seg" role="radiogroup" aria-label={a.status}>
            {Object.entries(a.statuses).map(([k, v]) => (
              <button type="button" key={k} role="radio" aria-checked={f.status === k} className={f.status === k ? `on ${k}` : ''} onClick={() => setF({ ...f, status: k })}>
                {v}
              </button>
            ))}
          </div>

          <label htmlFor="f-desc">{a.desc}</label>
          <textarea id="f-desc" dir="auto" rows="2" value={f.descFr} onChange={set('descFr')} placeholder={a.descPh} />

          <label htmlFor="f-specs">{a.specs}</label>
          <textarea id="f-specs" dir="auto" rows="4" value={f.specsFr} onChange={set('specsFr')} placeholder={a.specsPh} />

          <details className="adm-ar" open={!!(f.nameAr || f.descAr || f.specsAr)}>
            <summary>{a.arabic}</summary>
            <p className="adm-muted small">{a.arabicHelp}</p>
            <label htmlFor="f-name-ar">اسم الآلة</label>
            <input id="f-name-ar" dir="rtl" value={f.nameAr} onChange={set('nameAr')} />
            <label htmlFor="f-desc-ar">وصف قصير</label>
            <textarea id="f-desc-ar" dir="rtl" rows="2" value={f.descAr} onChange={set('descAr')} />
            <label htmlFor="f-specs-ar">المميزات (واحدة في كل سطر)</label>
            <textarea id="f-specs-ar" dir="rtl" rows="3" value={f.specsAr} onChange={set('specsAr')} placeholder={T.ar.specsPh} />
          </details>
        </section>

        <footer className="adm-sheet-foot">
          {err && <p className="adm-err">{err}</p>}
          <button type="button" className="adm-btn" onClick={onCancel} disabled={!!busy}>
            {a.cancel}
          </button>
          <button className="adm-btn primary" disabled={!!busy}>
            {busy || a.save}
          </button>
        </footer>
      </form>
    </div>
  )
}

/* ---------------- Page principale ---------------- */
export default function Admin() {
  const { lang, setLang } = useLang()
  const a = T[lang]
  const [pw, setPwState] = useState(getPw)
  const [list, setList] = useState(null)
  const [source, setSource] = useState('')
  const [tab, setTab] = useState('sale')
  const [q, setQ] = useState('')
  const [editing, setEditing] = useState(undefined) // undefined = fermé, null = nouvelle, objet = modifier
  const [confirm, setConfirm] = useState(null)
  const [toast, setToast] = useState('')
  const [busyId, setBusyId] = useState('')

  useEffect(() => {
    document.title = 'Gestion · Hassan Machines'
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  useEffect(() => {
    if (!pw) return
    fetchCatalogue({ fresh: true }).then((d) => {
      setList(d.machines)
      setSource(d.source)
    })
  }, [pw])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 3200)
    return () => clearTimeout(t)
  }, [toast])

  const logout = () => {
    setPw('')
    setPwState('')
    setList(null)
  }

  const fail = (x) => {
    if (x.status === 401) return logout()
    setToast(a.error + (x.message === 'no-server' ? a.noServer : x.message))
  }

  const saveAll = async (next) => {
    const data = await api('/api/machines', pw, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ machines: next }),
    })
    setList(data.machines)
    setSource('admin')
    setToast(a.saved)
  }

  const onSave = async (m) => {
    const exists = list.some((x) => x.id === m.id)
    await saveAll(exists ? list.map((x) => (x.id === m.id ? m : x)) : [m, ...list])
    setEditing(undefined)
  }
  onSave.upload = (blob) => api('/api/upload', pw, { method: 'POST', headers: { 'Content-Type': 'image/jpeg' }, body: blob })

  const quick = async (id, change) => {
    setBusyId(id)
    try {
      await saveAll(list.map((x) => (x.id === id ? { ...x, ...change, updatedAt: new Date().toISOString() } : x)))
    } catch (x) {
      fail(x)
    } finally {
      setBusyId('')
    }
  }

  const doDelete = async () => {
    const id = confirm.id
    setConfirm(null)
    setBusyId(id)
    try {
      await saveAll(list.filter((x) => x.id !== id))
    } catch (x) {
      fail(x)
    } finally {
      setBusyId('')
    }
  }

  const shown = useMemo(() => {
    if (!list) return []
    const s = q.trim().toLowerCase()
    return list.filter(
      (m) =>
        (tab === 'all' || (tab === 'sold') === (m.status === 'vendu')) &&
        (!s || `${m.name.fr} ${m.name.ar}`.toLowerCase().includes(s))
    )
  }, [list, tab, q])

  const LangBtn = (
    <div className="adm-lang">
      {['fr', 'ar'].map((l) => (
        <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>
          {l === 'fr' ? 'FR' : 'عربي'}
        </button>
      ))}
    </div>
  )

  if (!pw)
    return (
      <div className="adm">
        <div className="adm-top-lang">{LangBtn}</div>
        <Login a={a} onOk={setPwState} />
      </div>
    )

  const counts = list ? { sale: list.filter((m) => m.status !== 'vendu').length, sold: list.filter((m) => m.status === 'vendu').length, all: list.length } : {}
  const name = (m) => m.name[lang] || m.name.fr || m.name.ar

  return (
    <div className="adm">
      <header className="adm-bar">
        <a href="/" className="adm-brand">
          <img src="/logo.svg" alt="" width="32" height="32" />
          <span dir="ltr">
            <b>Hassan</b> Machines
          </span>
        </a>
        <div className="adm-bar-tools">
          {LangBtn}
          <a className="adm-link" href="/" target="_blank" rel="noreferrer">
            {a.viewSite}
          </a>
          <button className="adm-link" onClick={logout}>
            {a.logout}
          </button>
        </div>
      </header>

      <main className="adm-main">
        <button className="adm-btn primary adm-add" onClick={() => setEditing(null)}>
          <span aria-hidden>＋</span> {a.add}
        </button>

        {source === 'exemple' && <p className="adm-note">{a.sample}</p>}

        <div className="adm-tools">
          <div className="adm-tabs" role="tablist">
            {Object.entries(a.tabs).map(([k, v]) => (
              <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>
                {v} <small>{counts[k] ?? ''}</small>
              </button>
            ))}
          </div>
          <input id="adm-search" type="search" placeholder={a.search} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>

        {!list ? (
          <p className="adm-muted">…</p>
        ) : shown.length === 0 ? (
          <p className="adm-empty">{a.empty}</p>
        ) : (
          <ul className="adm-list">
            {shown.map((m) => (
              <li key={m.id} className={m.status === 'vendu' ? 'adm-item sold' : 'adm-item'} aria-busy={busyId === m.id}>
                <button className="adm-thumb" onClick={() => setEditing(m)} aria-label={a.edit}>
                  {m.images[0] ? <img src={m.images[0]} alt="" loading="lazy" /> : <I.Camera />}
                  {m.images.length > 1 && <small>{m.images.length}</small>}
                </button>
                <div className="adm-info">
                  <b>{name(m)}</b>
                  <span>
                    {m.price == null ? a.noPrice : formatPrice(m.price, lang)} · {categories.find((c) => c.id === m.category)?.[lang]}
                  </span>
                  <span className={`adm-chip ${m.status}`}>{a.statuses[m.status]}</span>
                </div>
                <div className="adm-actions">
                  <button className="adm-btn small" onClick={() => setEditing(m)}>
                    {a.edit}
                  </button>
                  <button className="adm-btn small" onClick={() => quick(m.id, { status: m.status === 'vendu' ? 'disponible' : 'vendu' })} disabled={busyId === m.id}>
                    {m.status === 'vendu' ? a.resell : a.sold}
                  </button>
                  <button className="adm-btn small danger" onClick={() => setConfirm(m)} disabled={busyId === m.id}>
                    {a.del}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {list && <p className="adm-muted small center">{a.count(list.length)}</p>}
      </main>

      {editing !== undefined && <Editor machine={editing} a={a} lang={lang} onCancel={() => setEditing(undefined)} onSave={onSave} />}

      {confirm && (
        <div className="adm-overlay" onClick={() => setConfirm(null)}>
          <div className="adm-card adm-confirm" role="alertdialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <p>{a.confirmDel(name(confirm))}</p>
            <div className="adm-row">
              <button className="adm-btn" onClick={() => setConfirm(null)} autoFocus>
                {a.cancel}
              </button>
              <button className="adm-btn danger-fill" onClick={doDelete}>
                {a.yes}
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="adm-toast" role="status">
          {toast}
        </div>
      )}
    </div>
  )
}
