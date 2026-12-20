import { createContext, useContext, useEffect, useState } from 'react'

export const dict = {
  fr: {
    nav: { catalogue: 'Catalogue', services: 'Services', contact: 'Contact' },
    menu: 'Menu',
    tagline: 'Machines à coudre · Tanger',
    title1: 'La bonne machine,',
    title2: 'pour chaque couture.',
    lead: 'Machines domestiques et industrielles, surjeteuses et brodeuses, neuves ou révisées. Choisissez la vôtre : on vous conseille et on vous répond à toute heure.',
    ctaMachines: 'Voir les machines',
    ctaContact: 'Nous contacter',
    perks: ['Neuves & révisées', 'Pièces & réparation', 'WhatsApp 24h/24'],
    catalogue: 'Catalogue',
    note: 'Prix en dirhams (TTC). Disponibilité à confirmer sur WhatsApp.',
    noteSample: 'Catalogue d’exemple, photos d’illustration (Wikimedia Commons).',
    status: { nouveau: 'Nouveau', vendu: 'Vendu', promo: 'Promo' },
    see: 'Voir',
    details: 'Détails',
    close: 'Fermer',
    prev: 'Photo précédente',
    next: 'Photo suivante',
    order: 'Commander sur WhatsApp',
    orderMsg: (name, price) => `Bonjour, je suis intéressé(e) par la machine « ${name} » (${price}).`,
    servicesTitle: 'Services',
    servicesSub: 'Un atelier complet, de l’achat à l’entretien.',
    services: [
      ['Vente', 'Machines neuves et d’occasion révisées, domestiques et industrielles.'],
      ['Réparation', 'Diagnostic, réglage de la tension, du crochet, de la synchronisation et du moteur.'],
      ['Pièces & accessoires', 'Aiguilles, pieds-de-biche, canettes, courroies, moteurs servo.'],
      ['Entretien', 'Nettoyage, lubrification et révision complète de votre machine.'],
    ],
    contactTitle: 'Contact',
    callLabel: (owner) => `Appelez ou écrivez à ${owner}`,
    call: 'Appeler',
    labels: { phone: 'Téléphone', facebook: 'Facebook', instagram: 'Instagram', website: 'Site web', address: 'Adresse' },
    formTitle: 'Demande rapide',
    formSub: 'Votre message arrive directement sur notre WhatsApp.',
    fName: 'Nom',
    fNamePh: 'Votre nom',
    fModel: 'Machine',
    fModelPh: 'Machine qui vous intéresse',
    fMsg: 'Message',
    fMsgPh: 'Votre message',
    send: 'Envoyer sur WhatsApp',
    waMsg: (n, m, msg) => `Bonjour, je suis ${n}.\nMachine : ${m || '—'}\n${msg}`,
    hello: 'Bonjour !',
    rights: 'Tous droits réservés',
  },
  ar: {
    nav: { catalogue: 'الكتالوج', services: 'الخدمات', contact: 'اتصل بنا' },
    menu: 'القائمة',
    tagline: 'آلات الخياطة · طنجة',
    title1: 'الآلة المناسبة،',
    title2: 'لكل خياطة.',
    lead: 'آلات خياطة منزلية وصناعية، آلات السورجي والتطريز، جديدة أو مُجدَّدة. اختر آلتك، نحن ننصحك ونجيبك في أي وقت.',
    ctaMachines: 'تصفح الآلات',
    ctaContact: 'تواصل معنا',
    perks: ['جديدة ومُجدَّدة', 'قطع الغيار والإصلاح', 'واتساب 24/24'],
    catalogue: 'الكتالوج',
    note: 'الأسعار بالدرهم. تأكد من التوفر عبر واتساب.',
    noteSample: 'كتالوج تجريبي، صور توضيحية (ويكيميديا).',
    status: { nouveau: 'جديد', vendu: 'مُباع', promo: 'تخفيض' },
    see: 'عرض',
    details: 'التفاصيل',
    close: 'إغلاق',
    prev: 'الصورة السابقة',
    next: 'الصورة التالية',
    order: 'اطلب عبر واتساب',
    orderMsg: (name, price) => `السلام عليكم، أنا مهتم(ة) بالآلة « ${name} » (${price}).`,
    servicesTitle: 'الخدمات',
    servicesSub: 'ورشة متكاملة، من الشراء إلى الصيانة.',
    services: [
      ['البيع', 'آلات جديدة ومستعملة مُجدَّدة، منزلية وصناعية.'],
      ['الإصلاح', 'تشخيص الأعطال، ضبط الشدّ والمكّوك والتوقيت والمحرك.'],
      ['قطع الغيار والإكسسوارات', 'إبر، أرجل الضغط، بكرات، أحزمة، محركات سيرفو.'],
      ['الصيانة', 'تنظيف، تزييت ومراجعة شاملة لآلتك.'],
    ],
    contactTitle: 'اتصل بنا',
    callLabel: (owner) => `اتصل أو راسل ${owner}`,
    call: 'اتصال',
    labels: { phone: 'الهاتف', facebook: 'فيسبوك', instagram: 'إنستغرام', website: 'الموقع', address: 'العنوان' },
    formTitle: 'طلب سريع',
    formSub: 'تصلنا رسالتك مباشرة على واتساب.',
    fName: 'الاسم',
    fNamePh: 'اسمك',
    fModel: 'الآلة',
    fModelPh: 'الآلة التي تهمك',
    fMsg: 'الرسالة',
    fMsgPh: 'رسالتك',
    send: 'أرسل عبر واتساب',
    waMsg: (n, m, msg) => `السلام عليكم، أنا ${n}.\nالآلة: ${m || '—'}\n${msg}`,
    hello: 'السلام عليكم!',
    rights: 'جميع الحقوق محفوظة',
  },
}

const LangCtx = createContext(null)

function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'fr' || saved === 'ar') return saved
  } catch {}
  return navigator.language?.startsWith('ar') ? 'ar' : 'fr'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('lang', lang)
    } catch {}
  }, [lang])
  return <LangCtx.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</LangCtx.Provider>
}

export const useLang = () => useContext(LangCtx)
