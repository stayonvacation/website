export const destinations = [
  { name: 'Goa', state: 'Goa', tagline: 'Sun, sand and susegad', image: '1512343879784-a960bf40e7f2', count: 3 },
  { name: 'Lonavala', state: 'Maharashtra', tagline: 'Misty hills, monsoon magic', image: '1464822759023-fed622ff2c3b', count: 2 },
  { name: 'Alibaug', state: 'Maharashtra', tagline: 'Coastal calm, minutes from Mumbai', image: '1507525428034-b723cf961d3e', count: 2 },
  { name: 'Udaipur', state: 'Rajasthan', tagline: 'The city of lakes', image: '1599661046289-e31897846e41', count: 1 },
  { name: 'Jaipur', state: 'Rajasthan', tagline: 'Royal heritage and pink skylines', image: '1477587458883-47145ed94245', count: 1 },
  { name: 'Manali', state: 'Himachal Pradesh', tagline: 'Pine forests and snow peaks', image: '1626621341517-bbf3d9990a23', count: 1 },
  { name: 'Alleppey', state: 'Kerala', tagline: 'Backwaters and slow mornings', image: '1602216056096-3b40cc0c9944', count: 1 },
  { name: 'Coorg', state: 'Karnataka', tagline: 'Coffee estates in the clouds', image: '1506905925346-21bda4d32df4', count: 1 },
]

export const collections = [
  { id: 'private-pool', title: 'Private Pool Villas', desc: 'Your own pool, your own rules.', image: '1613490493576-7fde63acd811', filter: { pool: true } },
  { id: 'weekend', title: 'Weekend Getaways', desc: 'Close to the city, far from the noise.', image: '1600596542815-ffad4c1539a9', filter: { tag: 'weekend' } },
  { id: 'luxury', title: 'Luxury Collection', desc: 'Hand-picked icons of design and service.', image: '1580587771525-78b9dba3b914', filter: { tag: 'luxury' } },
  { id: 'family', title: 'Family-Friendly Stays', desc: 'Space, safety and fun for every age.', image: '1600607687939-ce8a6c25118c', filter: { tag: 'family' } },
  { id: 'pet', title: 'Pet-Friendly Villas', desc: 'Because family includes four legs.', image: '1568605114967-8130f3a36994', filter: { pet: true } },
  { id: 'mountain', title: 'Mountain Escapes', desc: 'Cool air, warm fireplaces.', image: '1464822759023-fed622ff2c3b', filter: { category: 'Mountain' } },
]

export const experiences = [
  { id: 1, title: 'Private Chef Dining', desc: 'A multi-course menu cooked in your villa kitchen.', price: 4500, image: '1414235077428-338989a2e8c0', duration: '3 hrs' },
  { id: 2, title: 'Sunrise Yoga & Wellness', desc: 'Guided sessions on the lawn followed by a herbal breakfast.', price: 1800, image: '1544367567-0f2fcb009e0b', duration: '2 hrs' },
  { id: 3, title: 'Vineyard Tasting Tour', desc: 'Walk the vines and sample estate wines with a sommelier.', price: 2600, image: '1506377247377-2a5b3b417ebb', duration: '4 hrs' },
  { id: 4, title: 'Sunset Sailing', desc: 'Cruise the coast on a private boat with sundowners.', price: 7200, image: '1500375592092-40eb2168fd21', duration: '2.5 hrs' },
  { id: 5, title: 'Guided Forest Trek', desc: 'Naturalist-led trails with a picnic breakfast.', price: 1500, image: '1551632811-561732d1e306', duration: '5 hrs' },
  { id: 6, title: 'Poolside Movie Night', desc: 'Outdoor screen, popcorn and blankets by the water.', price: 3200, image: '1489599849927-2ee91cede3ba', duration: '3 hrs' },
]

export const offers = [
  { id: 1, code: 'WELCOME10', title: 'Welcome Offer', discount: 10, type: 'percent', desc: 'Flat 10% off on your first demo booking.', valid: 'Valid all year' },
  { id: 2, code: 'LONGSTAY15', title: 'Stay Longer, Save More', discount: 15, type: 'percent', desc: '15% off on stays of 4 nights or more.', valid: 'Min. 4 nights' },
  { id: 3, code: 'WEEKDAY20', title: 'Midweek Escape', discount: 20, type: 'percent', desc: '20% off Sunday to Thursday check-ins.', valid: 'Sun–Thu' },
  { id: 4, code: 'NEWYEAR25', title: 'New Year Special', discount: 25, type: 'percent', desc: 'Ring in the year with 25% off select villas.', valid: 'Dec 28 – Jan 3' },
]

export const testimonials = [
  { id: 1, name: 'Ananya Deshmukh', city: 'Pune', rating: 5, text: 'Villa Aurelia was beyond our expectations. The pool, the staff and the food made our reunion unforgettable.', avatar: '1494790108377-be9c29b29330' },
  { id: 2, name: 'Rohan Mehta', city: 'Mumbai', rating: 5, text: 'Seamless booking and a stunning Alibaug villa. Our dog had a blast too — truly pet-friendly.', avatar: '1507003211169-0a1dd7228f2d' },
  { id: 3, name: 'Priya Nair', city: 'Bengaluru', rating: 4, text: 'The Coorg estate felt like a private world. Mornings in the mist with fresh coffee were pure magic.', avatar: '1438761681033-6461ffad8d80' },
  { id: 4, name: 'Karan Singhania', city: 'Delhi', rating: 5, text: 'Udaipur haveli with lake views. Genuinely five-star service at a villa. Will book again.', avatar: '1500648767791-00dcc994a43e' },
]

export const blogs = [
  { id: 1, title: '10 Villa Stays Within 3 Hours of Mumbai', category: 'Guides', date: 'Nov 28, 2026', read: '6 min', image: '1507525428034-b723cf961d3e', excerpt: 'From Alibaug beach houses to Lonavala hill retreats, these escapes make every weekend count.' },
  { id: 2, title: 'How to Plan the Perfect Group Getaway', category: 'Tips', date: 'Nov 14, 2026', read: '5 min', image: '1528605248644-14dd04022da1', excerpt: 'Splitting costs, picking rooms and keeping everyone happy — our simple checklist.' },
  { id: 3, title: 'Why Private Pool Villas Are Worth It', category: 'Inspiration', date: 'Oct 30, 2026', read: '4 min', image: '1613490493576-7fde63acd811', excerpt: 'Privacy, space and a pool all to yourselves: the case for stepping up from a hotel.' },
]

export const whyChoose = [
  { icon: 'ShieldCheck', title: 'Verified Properties', desc: 'Every villa is inspected for quality, safety and cleanliness.' },
  { icon: 'ConciergeBell', title: '24/7 Concierge', desc: 'Dedicated support before, during and after your stay.' },
  { icon: 'BadgePercent', title: 'Transparent Pricing', desc: 'See taxes and fees upfront. No surprises at checkout.' },
  { icon: 'ChefHat', title: 'In-Villa Experiences', desc: 'Private chefs, wellness, tours and celebrations on request.' },
]

export const reviewsFor = (villaName) => [
  { id: 1, name: 'Meera S.', date: 'Nov 2026', rating: 5, text: `Absolutely loved ${villaName}. Spotless, spacious and the caretaker was incredibly helpful.` },
  { id: 2, name: 'Arjun K.', date: 'Oct 2026', rating: 5, text: 'Perfect for a family weekend. Kids spent the whole day at the pool. Great value.' },
  { id: 3, name: 'Sneha P.', date: 'Sep 2026', rating: 4, text: 'Beautiful property and great location. Wi-Fi was a little slow, otherwise flawless.' },
]
