import { img } from '../utils/image'

// Curated pools of Unsplash photo ids (hot-linked, lazy loaded, with graceful fallback).
const EXTERIORS = [
  '1613490493576-7fde63acd811', '1512917774080-9991f1c4c750', '1564013799919-ab600027ffc6',
  '1600596542815-ffad4c1539a9', '1613977257363-707ba9348227', '1580587771525-78b9dba3b914',
  '1602343168117-bb8ffe3e2e9f', '1600607687939-ce8a6c25118c', '1582268611958-ebfd161ef9cf',
  '1570129477492-45c003edd2be', '1568605114967-8130f3a36994', '1576941089067-2de3c901e126',
  '1600585154340-be6161a56a0c', '1601760562234-9814eea6663a', '1600566753190-17f0baa2a6c3',
  '1499793983690-e29da59ef1c2', '1540541338287-41700207dee6', '1520250497591-112f2f40a3f4',
]
const INTERIORS = [
  '1616594039964-ae9021a400a0', '1618221195710-dd6b41faaea6', '1505691938895-1758d7feb511',
  '1560448204-e02f11c3d0e2', '1502672260266-1c1ef2d93688', '1484154218962-a197022b5858',
  '1600210492486-724fe5c67fb0', '1600573472592-401b489a3cdc', '1600047509807-ba8f99d2cdde',
  '1493809842364-78817add7ffb', '1522708323590-d24dbb6b0267', '1542314831-068cd1dbfeeb',
]

const AMENITY_SETS = {
  pool: ['Private Pool', 'Wi-Fi', 'Air Conditioning', 'Chef on Call', 'BBQ Grill', 'Parking'],
  hill: ['Mountain View', 'Fireplace', 'Wi-Fi', 'Bonfire', 'Garden', 'Parking'],
  beach: ['Beach Access', 'Private Pool', 'Wi-Fi', 'Outdoor Dining', 'Air Conditioning', 'Parking'],
}

const raw = [
  ['Villa Aurelia', 'Lonavala', 'Maharashtra', 'Luxury', 5, 5, 12, 38500, 4.9, 128, true, false, 'pool', ['weekend', 'luxury', 'family']],
  ['The Emerald Retreat', 'Goa', 'Goa', 'Beachfront', 4, 4, 9, 32000, 4.8, 203, true, true, 'beach', ['weekend', 'pet', 'family']],
  ['Casa Palmera', 'Alibaug', 'Maharashtra', 'Beachfront', 3, 3, 7, 21500, 4.7, 96, true, true, 'beach', ['weekend', 'pet']],
  ['Himalayan Cedar Lodge', 'Manali', 'Himachal Pradesh', 'Mountain', 4, 4, 10, 27000, 4.8, 77, false, true, 'hill', ['family', 'pet']],
  ['Lakeview Haveli', 'Udaipur', 'Rajasthan', 'Heritage', 6, 6, 14, 46000, 4.9, 151, true, false, 'pool', ['luxury', 'family']],
  ['Saffron Courtyard', 'Jaipur', 'Rajasthan', 'Heritage', 5, 5, 12, 29500, 4.6, 64, true, false, 'pool', ['family', 'luxury']],
  ['Coorg Mist Estate', 'Coorg', 'Karnataka', 'Plantation', 4, 4, 8, 24000, 4.8, 112, false, true, 'hill', ['weekend', 'pet', 'family']],
  ['Backwater Bliss Villa', 'Alleppey', 'Kerala', 'Tropical', 3, 3, 6, 19800, 4.7, 88, true, false, 'beach', ['weekend']],
  ['Azure Horizon', 'Goa', 'Goa', 'Luxury', 6, 6, 14, 52000, 5.0, 74, true, true, 'beach', ['luxury', 'family', 'weekend']],
  ['Pine Ridge Chalet', 'Mahabaleshwar', 'Maharashtra', 'Mountain', 3, 3, 8, 17500, 4.5, 59, false, true, 'hill', ['weekend', 'pet', 'family']],
  ['Monsoon Manor', 'Lonavala', 'Maharashtra', 'Modern', 4, 4, 10, 26500, 4.7, 134, true, false, 'pool', ['weekend', 'family']],
  ['Sunset Cove', 'Alibaug', 'Maharashtra', 'Modern', 5, 5, 12, 34000, 4.8, 91, true, true, 'beach', ['weekend', 'luxury']],
  ['Tea Estate Bungalow', 'Munnar', 'Kerala', 'Plantation', 3, 3, 6, 16500, 4.6, 70, false, false, 'hill', ['family']],
  ['Ranthambore Wild Villa', 'Ranthambore', 'Rajasthan', 'Heritage', 4, 4, 8, 23500, 4.5, 48, true, false, 'pool', ['family']],
  ['Olive Grove Estate', 'Nashik', 'Maharashtra', 'Vineyard', 4, 4, 10, 22000, 4.7, 83, true, true, 'pool', ['weekend', 'pet', 'family']],
  ['Cliffside Serenity', 'Kasauli', 'Himachal Pradesh', 'Mountain', 3, 3, 6, 18500, 4.6, 52, false, true, 'hill', ['weekend', 'pet']],
  ['Infinity Edge Residence', 'Goa', 'Goa', 'Modern', 5, 6, 11, 41000, 4.9, 109, true, false, 'beach', ['luxury', 'weekend']],
  ['Kodaikanal Cloud House', 'Kodaikanal', 'Tamil Nadu', 'Mountain', 4, 4, 9, 20500, 4.6, 66, false, true, 'hill', ['family', 'pet']],
]

const blurbs = {
  Luxury: 'An architectural statement of understated luxury, this villa pairs double-height living spaces with a sun-drenched private pool and manicured lawns.',
  Beachfront: 'Step from your terrace onto soft sand. Salt-washed interiors, breezy verandahs and a pool that mirrors the horizon.',
  Mountain: 'Wake to drifting clouds and pine-scented air. Warm timber interiors, a crackling bonfire deck and uninterrupted valley views.',
  Heritage: 'Carved arches, cool courtyards and royal-era details meet thoughtful modern comforts in this beautifully restored retreat.',
  Plantation: 'Set amid rolling estates, this stay blends colonial charm with a quiet, slow-living rhythm and fresh-from-the-garden meals.',
  Tropical: 'Palm-fringed gardens, open-air dining and gentle water views make this a barefoot-luxury escape.',
  Modern: 'Clean lines, floor-to-ceiling glass and a resort-style pool deliver a contemporary escape built for groups and celebrations.',
  Vineyard: 'Surrounded by vines, this estate offers tasting-worthy sunsets, a pool deck and effortless, rustic-chic hospitality.',
}

export const villas = raw.map((r, i) => {
  const [name, destination, state, category, bedrooms, bathrooms, guests, price, rating, reviews, pool, pet, amen, tags] = r
  const ext = EXTERIORS[i % EXTERIORS.length]
  const images = [ext, INTERIORS[i % INTERIORS.length], EXTERIORS[(i + 5) % EXTERIORS.length], INTERIORS[(i + 3) % INTERIORS.length], INTERIORS[(i + 7) % INTERIORS.length]]
  const amenities = AMENITY_SETS[amen].filter((a) => pool || a !== 'Private Pool')
  return {
    id: i + 1,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    name, destination, state, category, bedrooms, bathrooms, guests, price, rating, reviews,
    pool, pet, tags,
    amenities: [...amenities, ...(i % 2 ? ['Home Theatre'] : ['Game Room']), ...(i % 3 === 0 ? ['Jacuzzi'] : [])],
    images: images.map((id) => id),
    image: img(ext, 900),
    description: `${blurbs[category]} Sleeps up to ${guests} guests across ${bedrooms} en-suite bedrooms, with a dedicated caretaker and an in-house chef on request.`,
    highlights: [
      `${bedrooms} spacious en-suite bedrooms`,
      pool ? 'Private swimming pool with lounge deck' : 'Sun-lit garden and bonfire deck',
      'Dedicated caretaker & in-house chef on request',
      pet ? 'Pet-friendly with a fenced lawn' : 'Quiet, private and gated property',
    ],
    pool_info: pool
      ? { size: `${12 + (i % 4) * 2}m x ${5 + (i % 3)}m`, depth: '1.0m – 1.6m', heated: i % 3 === 0, hours: '7:00 AM – 9:00 PM' }
      : null,
    rules: ['No loud music after 10:30 PM', 'Outside guests need prior approval', 'No smoking inside bedrooms', pet ? 'Pets welcome (extra cleaning fee may apply)' : 'Pets are not allowed', 'Valid government ID required at check-in'],
    checkIn: '2:00 PM',
    checkOut: '11:00 AM',
  }
})

export const categories = ['All', ...Array.from(new Set(villas.map((v) => v.category)))]
export const destinationNames = Array.from(new Set(villas.map((v) => v.destination))).sort()
export const getVilla = (slug) => villas.find((v) => v.slug === slug || String(v.id) === String(slug))
export const getVillaImages = (v, w = 1200) => v.images.map((id) => img(id, w))
