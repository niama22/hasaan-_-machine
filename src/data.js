// Catalogue des machines, en français (fr) et en arabe (ar).
// Les prix sont indicatifs : remplacez-les par vos vrais prix.
export const categories = [
  { id: 'all', fr: 'Toutes', ar: 'الكل' },
  { id: 'domestique', fr: 'Domestiques', ar: 'منزلية' },
  { id: 'industrielle', fr: 'Industrielles', ar: 'صناعية' },
  { id: 'surjeteuse', fr: 'Surjeteuses', ar: 'سورجي' },
  { id: 'brodeuse', fr: 'Brodeuses', ar: 'تطريز' },
  { id: 'vintage', fr: 'Vintage', ar: 'كلاسيكية' },
]

export const machines = [
  {
    id: 'classic-200',
    category: 'domestique',
    type: 'classic',
    color: '#f3f2ee',
    accent: '#1d4ed8',
    price: 2800,
    name: { fr: 'Atelier Classic 200', ar: 'أتولييه كلاسيك 200' },
    tagline: { fr: 'La machine familiale fiable pour tous les jours.', ar: 'الآلة العائلية الموثوقة للاستعمال اليومي.' },
    specs: {
      fr: { Points: '23 programmes', Vitesse: '800 pts/min', Moteur: '70 W', Poids: '6,5 kg' },
      ar: { الغرز: '23 برنامج', السرعة: '800 غرزة/د', المحرك: '70 واط', الوزن: '6.5 كغ' },
    },
  },
  {
    id: 'industrielle-s7',
    category: 'industrielle',
    type: 'industrial',
    color: '#2c3034',
    accent: '#e9e9e4',
    price: 6900,
    name: { fr: 'Industrielle Point Droit S-7', ar: 'صناعية غرزة مستقيمة S-7' },
    tagline: { fr: 'Point droit rapide pour ateliers et confection.', ar: 'غرزة مستقيمة سريعة للورشات والخياطة الصناعية.' },
    specs: {
      fr: { Points: 'Point droit', Vitesse: '5 000 pts/min', Moteur: 'Servo 550 W', Table: 'Incluse' },
      ar: { الغرز: 'غرزة مستقيمة', السرعة: '5000 غرزة/د', المحرك: 'سيرفو 550 واط', الطاولة: 'مرفقة' },
    },
  },
  {
    id: 'surjeteuse-o4',
    category: 'surjeteuse',
    type: 'overlock',
    color: '#f5f4f0',
    accent: '#1d4ed8',
    price: 3900,
    name: { fr: 'Surjeteuse 4 fils O-4', ar: 'سورجي 4 خيوط O-4' },
    tagline: { fr: 'Finitions nettes et coutures extensibles.', ar: 'تشطيب نظيف وخياطة مرنة.' },
    specs: {
      fr: { Fils: '3 / 4 fils', Vitesse: '1 300 pts/min', Couteau: 'Intégré', Poids: '7 kg' },
      ar: { الخيوط: '3 / 4 خيوط', السرعة: '1300 غرزة/د', السكين: 'مدمج', الوزن: '7 كغ' },
    },
  },
  {
    id: 'vintage-1950',
    category: 'vintage',
    type: 'vintage',
    color: '#141414',
    accent: '#c9a24a',
    price: 4500,
    name: { fr: 'Vintage Noire 1950', ar: 'كلاسيكية سوداء 1950' },
    tagline: { fr: 'Fonte noire et filets dorés, restaurée à la main.', ar: 'حديد صلب أسود بخطوط ذهبية، مرمّمة يدوياً.' },
    specs: {
      fr: { Points: 'Point droit', Entraînement: 'Manuel / pédale', Matière: 'Fonte', Poids: '12 kg' },
      ar: { الغرز: 'غرزة مستقيمة', التشغيل: 'يدوي / دوّاسة', المادة: 'حديد صلب', الوزن: '12 كغ' },
    },
  },
  {
    id: 'brodeuse-e10',
    category: 'brodeuse',
    type: 'embroidery',
    color: '#fafafa',
    accent: '#1f5fbf',
    price: 9900,
    name: { fr: 'Brodeuse E-10', ar: 'آلة تطريز E-10' },
    tagline: { fr: 'Couture et broderie avec cadre de 10 × 10 cm.', ar: 'خياطة وتطريز بإطار 10 × 10 سم.' },
    specs: {
      fr: { Motifs: '120 intégrés', Cadre: '10 × 10 cm', Écran: 'Tactile', Port: 'USB' },
      ar: { التصاميم: '120 مدمج', الإطار: '10 × 10 سم', الشاشة: 'لمسية', المنفذ: 'USB' },
    },
  },
  {
    id: 'compacte-mini',
    category: 'domestique',
    type: 'mini',
    color: '#bcd3e6',
    accent: '#ffffff',
    price: 1200,
    name: { fr: 'Compacte Mini', ar: 'ميني المدمجة' },
    tagline: { fr: 'Légère, idéale pour débuter et les retouches.', ar: 'خفيفة، مثالية للمبتدئين والتعديلات.' },
    specs: {
      fr: { Points: '12 programmes', Vitesse: '600 pts/min', Moteur: '45 W', Poids: '3,8 kg' },
      ar: { الغرز: '12 برنامج', السرعة: '600 غرزة/د', المحرك: '45 واط', الوزن: '3.8 كغ' },
    },
  },
  {
    id: 'industrielle-z2',
    category: 'industrielle',
    type: 'industrial',
    color: '#e8e6df',
    accent: '#1d4ed8',
    price: 7400,
    name: { fr: 'Industrielle Zigzag Z-2', ar: 'صناعية زيكزاك Z-2' },
    tagline: { fr: 'Zigzag industriel pour lingerie, cuir léger et voilerie.', ar: 'زيكزاك صناعي للملابس الداخلية والجلد الخفيف.' },
    specs: {
      fr: { Points: 'Zigzag 8 mm', Vitesse: '4 500 pts/min', Moteur: 'Servo 550 W', Table: 'Incluse' },
      ar: { الغرز: 'زيكزاك 8 مم', السرعة: '4500 غرزة/د', المحرك: 'سيرفو 550 واط', الطاولة: 'مرفقة' },
    },
  },
  {
    id: 'surjeteuse-o5',
    category: 'surjeteuse',
    type: 'overlock',
    color: '#2c3034',
    accent: '#f2c14e',
    price: 5200,
    name: { fr: 'Surjeteuse 5 fils O-5', ar: 'سورجي 5 خيوط O-5' },
    tagline: { fr: 'Surjet et point de sécurité en un seul passage.', ar: 'سورجي وغرزة أمان في مرور واحد.' },
    specs: {
      fr: { Fils: '2 / 3 / 4 / 5 fils', Vitesse: '1 500 pts/min', Couteau: 'Intégré', Poids: '8,5 kg' },
      ar: { الخيوط: '2 / 3 / 4 / 5 خيوط', السرعة: '1500 غرزة/د', السكين: 'مدمج', الوزن: '8.5 كغ' },
    },
  },
]

// Image de chaque machine : remplacez par vos photos, ex. image: '/machines/ma-photo.jpg'
for (const m of machines) m.image ??= `/machines/${m.id}.svg`

export const formatPrice = (n, lang = 'fr') =>
  lang === 'ar' ? `${n} درهم` : n.toLocaleString('fr-FR') + ' DH'
