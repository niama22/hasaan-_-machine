// Catégories du catalogue (choisies dans la page /admin).
export const categories = [
  { id: 'all', fr: 'Toutes', ar: 'الكل' },
  { id: 'domestique', fr: 'Domestiques', ar: 'منزلية' },
  { id: 'industrielle', fr: 'Industrielles', ar: 'صناعية' },
  { id: 'surjeteuse', fr: 'Surjeteuses', ar: 'سورجي' },
  { id: 'brodeuse', fr: 'Brodeuses', ar: 'تطريز' },
  { id: 'vintage', fr: 'Vintage', ar: 'كلاسيكية' },
  { id: 'pieces', fr: 'Pièces', ar: 'قطع الغيار' },
]

// Catalogue d'exemple : affiché tant qu'aucune machine n'a été enregistrée depuis /admin.
export const sampleRows = [
  {
    id: 'brother-se1900',
    nom_fr: 'Brother SE1900 couture & broderie',
    nom_ar: 'براذر SE1900 خياطة وتطريز',
    categorie: 'brodeuse',
    prix: '7900',
    photo: '/photos/brother-2.jpg | /photos/brother-1.jpg',
    description_fr: 'Machine électronique 2 en 1 : couture et broderie, grand écran tactile couleur.',
    description_ar: 'آلة إلكترونية 2 في 1: خياطة وتطريز، شاشة لمس ملونة كبيرة.',
    caracteristiques_fr: 'Points: 240 | Motifs de broderie: 138 | Cadre: 13 × 18 cm | Écran: Tactile couleur',
    caracteristiques_ar: 'الغرز: 240 | تصاميم التطريز: 138 | الإطار: 13 × 18 سم | الشاشة: لمس ملونة',
    statut: 'nouveau',
    credit_photo: 'Photos : Maomaoox, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    id: 'janome-electronique',
    nom_fr: 'Janome électronique',
    nom_ar: 'جانومي إلكترونية',
    categorie: 'domestique',
    prix: '3200',
    photo: '/photos/janome-1.jpg | /photos/janome-2.jpg',
    description_fr: 'Machine familiale électronique, légère et précise, idéale pour la maison et les retouches.',
    description_ar: 'آلة عائلية إلكترونية، خفيفة ودقيقة، مثالية للمنزل والتعديلات.',
    caracteristiques_fr: 'Usage: Maison | Points: Programmés | Enfile-aiguille: Oui | État: Révisée',
    caracteristiques_ar: 'الاستعمال: المنزل | الغرز: مبرمجة | إدخال الخيط: نعم | الحالة: مُجدَّدة',
    statut: 'disponible',
    credit_photo: 'Photos : Scailyna, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    id: 'juki-industrielle',
    nom_fr: 'Juki industrielle',
    nom_ar: 'جوكي صناعية',
    categorie: 'industrielle',
    prix: '6900',
    photo: '/photos/juki-1.jpg | /photos/juki-2.jpg',
    description_fr: 'Machine d’atelier robuste pour la confection en série, sur table.',
    description_ar: 'آلة ورشة متينة للخياطة بالجملة، على طاولة.',
    caracteristiques_fr: 'Usage: Atelier | Moteur: Servo | Table: Incluse | État: Révisée',
    caracteristiques_ar: 'الاستعمال: ورشة | المحرك: سيرفو | الطاولة: مرفقة | الحالة: مُجدَّدة',
    statut: 'disponible',
    credit_photo: 'Photos : Тиверополник, CC BY-SA 4.0, Wikimedia Commons',
  },
  {
    id: 'pfaff-hobbylock',
    nom_fr: 'Surjeteuse Pfaff hobbylock 2.0',
    nom_ar: 'سورجي بفاف هوبيلوك 2.0',
    categorie: 'surjeteuse',
    prix: '3900',
    photo: '/photos/pfaff-4.jpg | /photos/pfaff-2.jpg | /photos/pfaff-3.jpg',
    description_fr: 'Surjet 3 ou 4 fils pour des finitions nettes et des coutures extensibles.',
    description_ar: 'سورجي 3 أو 4 خيوط لتشطيب نظيف وخياطة مرنة.',
    caracteristiques_fr: 'Fils: 3 / 4 | Couteau: Intégré | Enfilage: Codes couleur | État: Révisée',
    caracteristiques_ar: 'الخيوط: 3 / 4 | السكين: مدمج | إدخال الخيط: بالألوان | الحالة: مُجدَّدة',
    statut: 'promo',
    credit_photo: 'Photos : Scailyna, CC BY-SA 4.0, Wikimedia Commons',
  },
]

export const formatPrice = (n, lang = 'fr') => {
  if (n == null) return lang === 'ar' ? 'السعر عند الطلب' : 'Prix sur demande'
  return lang === 'ar' ? `${n} درهم` : n.toLocaleString('fr-FR') + ' DH'
}
