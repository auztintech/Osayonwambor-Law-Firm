/**
 * Partners shown on the home page and the Partners page.
 *
 * Photos: drop a portrait into src/assets/partners/ named after the partner's
 * `id` (e.g. src/assets/partners/a-osayomwanbor.jpg). jpg, jpeg, png and webp
 * all work, and it is picked up automatically. Portrait photos (about 4:5)
 * look best. Until a photo is added, a monogram card is shown instead.
 *
 * TODO: replace the placeholder partners below with the real names and roles.
 */
import principalPhoto from '../assets/hero.png'

const photos = import.meta.glob('../assets/partners/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
})

const photoFor = (id) =>
  Object.entries(photos).find(([path]) => path.split('/').pop().split('.')[0] === id)?.[1]

const list = [
  {
    id: 'a-osayomwanbor',
    name: 'Barr. A. Osayomwanbor',
    role: 'Principal Partner',
    note: 'Solicitor & Notary Public',
    // the hero photograph is used until a dedicated portrait is added
    fallback: principalPhoto,
    focus: '58% 12%',
  },
  {
    id: 'okunbo',
    name: 'Christopher Okunbor (Esq.)',
    role: 'Associate',
    note: '',
  },
  {
    id: 'new1',
    name: 'Gloria Ugbodaga (Esq.)',
    role: 'Associate',
    note: '',
  },
  {
    id: 'bridget',
    name: 'Omoh-Asun Bridget (Esq.)',
    role: 'Associate',
    note: '',
  },
  {
    id: 'new2',
    name: 'Jennifer Agbontean (Esq.)',
    role: 'Associate',
    note: '',
  },
  {
    id: 'neww',
    name: 'Moses Aiwikhoe (Esq.)',
    role: 'Associate',
    note: '',
  },
  {
    id: 'oo-obaseki',
    name: 'O.O. Obaseki (Esq.)',
    role: 'Associate',
    note: '',
  },
  {
    id: 'omorege',
    name: 'U. P. Omorege (Esq.)',
    role: 'Associate',
    note: '',
    
  },
  {
    id: 'new5',
    name: 'Amaka Uyioghosa Onwodi (Esq.)',
    role: 'Associate',
    note: '',
    
  },
   {
    id: 'new3',
    name: 'Divine-mercy Ogechukwu Ikhuoria',
    role: 'Admin',
    note: '',
    
  },
]

export const partners = list.map((p) => ({ ...p, photo: photoFor(p.id) || p.fallback || null }))
