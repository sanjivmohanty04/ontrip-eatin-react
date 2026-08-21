// `photo` is a slug matching a filename in src/assets/photos/ (e.g. 'haveli' -> haveli.png).
// Each of the 9 restaurants below has its own dedicated photo.
//
// NOTE on data below:
// - `rating` values are estimates (4.5-4.7) inferred from the qualitative
//   review descriptions provided -- no numeric star ratings were supplied.
//   Swap these for real figures (e.g. from Google) whenever you have them.
// - `lat`/`lng` are approximate area-center coordinates for Patong Beach
//   (Phuket) and Ao Nang (Krabi) with small manual offsets per address --
//   not precise geocodes. Good enough for city-level "Near You" sorting,
//   not for turn-by-turn directions.

export const INDIAN = [
  { name: 'Punjabi Resto',                                city: 'Phuket', addr: '91/22, 200 Rat Uthit Song Roi Pi Rd, Pa Tong, Kathu District, Phuket 83150, Thailand', price: 'THB 200-400 / person', contact: '+66 62 570 5000', rating: 4.6, cuisine: 'Punjabi',                  veg: false, lat: 7.8968, lng: 98.2975, map: 'https://maps.google.com/?q=Punjabi+Resto+Phuket',                                 photo: 'punjabi-resto' },
  { name: 'Haveli',                                        city: 'Phuket', addr: '2/9-12, Sirirat Rd, Pa Tong, Kathu District, Phuket 83150, Thailand',                  price: 'THB 300-500 / person', contact: '+66 82 731 0703', rating: 4.6, cuisine: 'North & South Indian',      veg: false, lat: 7.8955, lng: 98.2958, map: 'https://maps.google.com/?q=Haveli+Phuket',                                         photo: 'haveli' },
  { name: 'Jain & Vegetarian Restaurant Shree Gangour',    city: 'Phuket', addr: 'V7RV+3J9 on sea beach, 80/9 Soi Dr. Watthana, Pa Tong, Phuket, 83150, Thailand',          price: 'THB 200-400 / person', contact: '+91 98300 12133', rating: 4.7, cuisine: 'Jain / Pure Vegetarian',    veg: true,  lat: 7.8940, lng: 98.2950, map: 'https://maps.google.com/?q=Jain+%26+Vegetarian+Restaurant+Shree+Gangour+Phuket',    photo: 'jain-gangour' },
  { name: 'Hare Krishna Restaurant',                       city: 'Phuket', addr: '32 Sainamyen Rd, Pa Tong, Kathu District, Phuket 83150, Thailand',                       price: 'THB 200-400 / person', contact: '+66 61 856 3277', rating: 4.6, cuisine: 'Vegetarian & Vegan',        veg: true,  lat: 7.8930, lng: 98.2940, map: 'https://maps.google.com/?q=Hare+Krishna+Restaurant+Phuket',                        photo: 'hare-krishna' },
  { name: 'Punjab Palace Indian Restaurant',               city: 'Krabi',  addr: '191, Moo 3, Ao Nang, Mueang Krabi District, Krabi 81180, Thailand',                     price: 'THB 200-400 / person', contact: '+66 61 252 7540', rating: 4.5, cuisine: 'Punjabi / Indian',          veg: false, lat: 8.0331, lng: 98.8235, map: 'https://maps.google.com/?q=Punjab+Palace+Indian+Restaurant+Krabi',                 photo: 'punjab-palace' },
  { name: 'Amritsar Delight Restaurant',                   city: 'Krabi',  addr: '79/48, Moo 3, Ao Nang, Mueang Krabi District, Krabi 81180, Thailand',                   price: 'THB 200-400 / person', contact: '+66 95 259 4236', rating: 4.6, cuisine: 'Punjabi / Indian',          veg: false, lat: 8.0320, lng: 98.8250, map: 'https://maps.google.com/?q=Amritsar+Delight+Restaurant+Krabi',                     photo: 'amritsar-delight' },
  { name: 'Goan Bistro Krabi',                             city: 'Krabi',  addr: '130-154 Khlong Heng Rd, Ao Nang, Mueang Krabi District, Krabi 81180, Thailand',         price: 'THB 200-400 / person', contact: '+66 82 949 1694', rating: 4.6, cuisine: 'Goan / Seafood',            veg: false, lat: 8.0345, lng: 98.8225, map: 'https://maps.google.com/?q=Goan+Bistro+Krabi+Krabi',                                photo: 'goan-bistro' },
  { name: 'Sher A Punjab Restaurant',                      city: 'Krabi',  addr: '79/45, Ao Nang, Mueang Krabi District, Krabi 81180, Thailand',                          price: 'THB 400-600 / person', contact: '+66 61 246 4050', rating: 4.5, cuisine: 'Punjabi / Indian',          veg: false, lat: 8.0335, lng: 98.8260, map: 'https://maps.google.com/?q=Sher+A+Punjab+Restaurant+Krabi',                       photo: 'sher-a-punjab' },
  { name: 'Amritsar Delight 2 (Pure Vegetarian)',          city: 'Krabi',  addr: '143 Moo 2, Ao Nang, Mueang Krabi District, Krabi 81180, Thailand',                     price: 'THB 200-400 / person', contact: '+66 93 723 3971', rating: 4.6, cuisine: 'Punjabi / Pure Vegetarian', veg: true,  lat: 8.0300, lng: 98.8270, map: 'https://maps.google.com/?q=Amritsar+Delight+2+%28Pure+Vegetarian%29+Krabi',         photo: 'amritsar-delight-2' },
]

export const INTERNATIONAL = []

export const ALL_RESTAURANTS = [
  ...INDIAN.map((r, i)        => ({ ...r, id: `I${i}`, cat: 'Indian' })),
  ...INTERNATIONAL.map((r, i) => ({ ...r, id: `T${i}`, cat: 'International' })),
]

export const CUISINES = ['All', ...new Set(ALL_RESTAURANTS.map(r => r.cuisine))].sort()
export const CITIES   = ['All', 'Phuket', 'Krabi']

export function getDistance(lat1, lng1, lat2, lng2) {
  const R    = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a    = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function formatDist(km) {
  if (km < 1)  return `${Math.round(km * 1000)} m`
  if (km < 10) return `${km.toFixed(1)} km`
  return `${Math.round(km)} km`
}