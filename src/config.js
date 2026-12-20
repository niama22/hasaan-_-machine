// Informations de la boutique : modifiez-les ici, elles s'affichent dans tout le site.
export const brand = {
  name: 'Hassan',
  suffix: 'Machines',
  owner: 'Sakhr Hassan',
}

export const contact = {
  phone: '+212 6 67 07 26 35',
  whatsapp: '212667072635', // format international sans + ni espaces, pour wa.me
  facebook: 'https://www.facebook.com/hassan_machine',
  facebookLabel: 'hassan_machine',
  instagram: 'https://www.instagram.com/hassan_machines',
  instagramLabel: '@hassan_machines',
  website: '', // ex. 'https://www.hassanmachines.ma' (laisser vide pour masquer)
  websiteLabel: '',
  address: { fr: 'Al Mjad, Tanger, Maroc', ar: 'المجد، طنجة، المغرب' },
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Al Mjad Tanger Maroc'),
  hours: { fr: 'Disponible 24h/24 · 7j/7', ar: 'متوفرون 24/24 ساعة · 7/7 أيام' },
}


export const waLink = (text = '') =>
  `https://wa.me/${contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
