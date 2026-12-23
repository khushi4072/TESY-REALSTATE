// Shared by the About page and the home page map section.
// img: a famous place in each location, from Wikimedia Commons.
// spots: other well-known places there. The photo licenses
// need a visible credit, so keep `credit` in step with `img` (see PhotoCredits.vue).
export const locations = [
  {
    key: 'delhi', name: 'Delhi', note: 'National capital region',
    blurb: 'A central point in the NCR, connected to the region’s growing residential corridors.',
    img: '/images/locations/delhi-red-fort.jpg', place: 'Red Fort (Lal Qila)',
    spots: ['India Gate', 'Qutub Minar', 'Lotus Temple'],
    credit: { by: 'A.Savin', license: 'Free Art License', url: 'https://commons.wikimedia.org/wiki/File:Red_Fort_in_Delhi_03-2016_img3.jpg' },
    lon: 77.209, lat: 28.614, side: 'left', lx: -40, ly: 14,
  },
  {
    key: 'gurugram', name: 'Gurugram', note: 'Delhi NCR',
    blurb: 'A major NCR destination with established business districts and residential communities.',
    img: '/images/locations/gurugram.jpg', place: 'DLF Cyber City',
    spots: ['Cyber Hub', 'Sultanpur National Park'],
    credit: { by: 'Tarun4u', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Cyber_City_View.jpg' },
    lon: 77.027, lat: 28.459, side: 'left', lx: -40, ly: 60,
  },
  {
    key: 'faridabad', name: 'Faridabad', note: 'Delhi NCR',
    blurb: 'A well-connected NCR city with established neighbourhoods and access to Delhi.',
    img: '/images/locations/faridabad.jpg', place: 'Surajkund',
    spots: ['Surajkund Crafts Mela', 'Raja Nahar Singh Palace'],
    credit: { by: 'Anupamg', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Suraj_Kund_Masonary_001.jpg' },
    lon: 77.318, lat: 28.409, side: 'left', lx: -40, ly: 202,
  },
  {
    key: 'noida', name: 'Noida', note: 'Delhi NCR growth corridor',
    blurb: 'A growth corridor where land holds its value, minutes from the city.',
    img: '/images/locations/noida.jpg', place: 'Rashtriya Dalit Prerna Sthal',
    spots: ['Okhla Bird Sanctuary', 'DLF Mall of India'],
    credit: { by: 'Leonegi', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Buddha_park_Noida.jpg' },
    lon: 77.39, lat: 28.54, side: 'left', lx: -40, ly: 106,
  },
  {
    key: 'vrindavan', name: 'Vrindavan', note: 'Spiritual corridor',
    blurb: 'Temple lanes and a calmer pace, close to the spiritual heart of the region.',
    img: '/images/locations/vrindavan.jpg', place: 'Prem Mandir',
    spots: ['Banke Bihari Temple', 'ISKCON Temple'],
    credit: { by: 'Parfen Rogozhin', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:A_Hindu_temple_Prem_Mandir_Love_temple_sights_culture_India.jpg' },
    lon: 77.7, lat: 27.58, side: 'right', lx: 250, ly: 154,
  },
  {
    key: 'dehradun', name: 'Dehradun', note: 'Serene foothills',
    blurb: 'Quiet foothills where daily life slows down and the air turns clean.',
    img: '/images/locations/dehradun.jpg', place: 'Forest Research Institute',
    spots: ['Robber’s Cave', 'Sahastradhara'],
    credit: { by: 'Stutee.rauthan', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Forest_Research_Institute_Dehradun_Uttrakhand,_India.jpg' },
    lon: 78.03, lat: 30.32, side: 'right', lx: 250, ly: 56,
  },
]
