// Shared by the About page and the home page map section.
// img: a famous place in each location, from Wikimedia Commons. These licenses
// need a visible credit, so keep `credit` in step with `img` (see PhotoCredits.vue).
export const locations = [
  {
    key: 'delhi', name: 'Delhi', note: 'National capital region',
    blurb: 'A central point in the NCR, connected to the region’s growing residential corridors.',
    img: '/images/locations/delhi.jpg', place: 'India Gate',
    credit: { by: 'Kavali Chandrakanth KCK', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Early_Morning_view_of_India_Gate_Delhi.jpg' },
    lon: 77.209, lat: 28.614, side: 'left', lx: -40, ly: 14,
  },
  {
    key: 'gurugram', name: 'Gurugram', note: 'Delhi NCR',
    blurb: 'A major NCR destination with established business districts and residential communities.',
    img: '/images/locations/gurugram.jpg', place: 'DLF Cyber City',
    credit: { by: 'Tarun4u', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Cyber_City_View.jpg' },
    lon: 77.027, lat: 28.459, side: 'left', lx: -40, ly: 60,
  },
  {
    key: 'faridabad', name: 'Faridabad', note: 'Delhi NCR',
    blurb: 'A well-connected NCR city with established neighbourhoods and access to Delhi.',
    img: '/images/locations/faridabad.jpg', place: 'Surajkund',
    credit: { by: 'Anupamg', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Suraj_Kund_Masonary_001.jpg' },
    lon: 77.318, lat: 28.409, side: 'left', lx: -40, ly: 202,
  },
  {
    key: 'noida', name: 'Noida', note: 'Delhi NCR growth corridor',
    blurb: 'A growth corridor where land holds its value, minutes from the city.',
    img: '/images/locations/noida.jpg', place: 'Rashtriya Dalit Prerna Sthal',
    credit: { by: 'Leonegi', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Buddha_park_Noida.jpg' },
    lon: 77.39, lat: 28.54, side: 'left', lx: -40, ly: 106,
  },
  {
    key: 'vrindavan', name: 'Vrindavan', note: 'Spiritual corridor',
    blurb: 'Temple lanes and a calmer pace, close to the spiritual heart of the region.',
    img: '/images/locations/vrindavan.jpg', place: 'Prem Mandir',
    credit: { by: 'Parfen Rogozhin', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:A_Hindu_temple_Prem_Mandir_Love_temple_sights_culture_India.jpg' },
    lon: 77.7, lat: 27.58, side: 'right', lx: 250, ly: 154,
  },
  {
    key: 'dehradun', name: 'Dehradun', note: 'Serene foothills',
    blurb: 'Quiet foothills where daily life slows down and the air turns clean.',
    img: '/images/locations/dehradun.jpg', place: 'Forest Research Institute',
    credit: { by: 'Stutee.rauthan', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Forest_Research_Institute_Dehradun_Uttrakhand,_India.jpg' },
    lon: 78.03, lat: 30.32, side: 'right', lx: 250, ly: 56,
  },
]
