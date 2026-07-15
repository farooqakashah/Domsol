export const SITE = {
  name: 'Domsol',
  fullName: 'Domsol Real Estate',
  tagline: 'Costa del Sol — premium properties',
  description:
    'Buy or rent villas, apartments and homes on the Costa del Sol with Domsol Real Estate. Bilingual Polish-Spanish team in Torremolinos, hand-picked listings from Marbella to Estepona, personal guidance from search to keys.',
  url: 'https://properties-fuengirola.es',
  themeColor: '#0f1620',
  address: {
    line1: 'C. Decano Antonio Zedano 5, Oficyna 22 Bis',
    postalCode: '29620',
    city: 'Torremolinos',
    province: 'Málaga',
    country: 'ES',
  },
  officeHours: [
    { days: 'Mon–Fri', hours: '09:00 – 19:00' },
    { days: 'Sat', hours: '10:00 – 14:00' },
  ],
  phones: ['+48 503 366 247', '+34 663 141 281'],
  whatsapp: '+34663141281',
  email: 'info@properties-fuengirola.es', // placeholder — real address is cloudflare-obfuscated on source
  social: {
    instagram: 'https://www.instagram.com/domsol_costadelsol/',
  },
} as const;
