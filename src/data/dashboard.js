export const demoUsers = [
  { id: 'u1', name: 'Vikas Rathod', email: 'customer@demo.com', password: 'demo123', role: 'customer', phone: '+91 7263 903 555', city: 'Nashik' },
  { id: 'u2', name: 'Admin Team', email: 'admin@demo.com', password: 'demo123', role: 'admin', phone: '+91 90000 00001', city: 'Mumbai' },
  { id: 'u3', name: 'Rajesh Kulkarni', email: 'owner@demo.com', password: 'demo123', role: 'owner', phone: '+91 90000 00002', city: 'Lonavala' },
  { id: 'u4', name: 'Sunita Patil', email: 'staff@demo.com', password: 'demo123', role: 'staff', phone: '+91 90000 00003', city: 'Goa' },
]

export const initialBookings = [
  { id: 'SOV-1042', villaId: 1, guest: 'Vikas Rathod', checkIn: '2027-01-10', checkOut: '2027-01-13', guests: 8, total: 128400, status: 'Confirmed', payment: 'Paid (Demo)' },
  { id: 'SOV-1038', villaId: 2, guest: 'Vikas Rathod', checkIn: '2027-02-05', checkOut: '2027-02-08', guests: 6, total: 108300, status: 'Confirmed', payment: 'Paid (Demo)' },
  { id: 'SOV-0991', villaId: 7, guest: 'Vikas Rathod', checkIn: '2026-10-12', checkOut: '2026-10-15', guests: 5, total: 81200, status: 'Completed', payment: 'Paid (Demo)' },
  { id: 'SOV-0954', villaId: 3, guest: 'Vikas Rathod', checkIn: '2026-08-02', checkOut: '2026-08-04', guests: 4, total: 49900, status: 'Completed', payment: 'Paid (Demo)' },
  { id: 'SOV-0920', villaId: 10, guest: 'Vikas Rathod', checkIn: '2026-06-20', checkOut: '2026-06-22', guests: 6, total: 40700, status: 'Cancelled', payment: 'Refunded (Demo)' },
]

export const adminBookings = [
  { id: 'SOV-1050', villaId: 9, guest: 'Neha Kapoor', checkIn: '2026-12-18', checkOut: '2026-12-21', guests: 10, total: 176800, status: 'Confirmed', payment: 'Paid (Demo)' },
  { id: 'SOV-1049', villaId: 5, guest: 'Vikram Rao', checkIn: '2026-12-20', checkOut: '2026-12-23', guests: 12, total: 154200, status: 'Pending', payment: 'Pending (Demo)' },
  { id: 'SOV-1047', villaId: 11, guest: 'Isha Jain', checkIn: '2026-12-22', checkOut: '2026-12-25', guests: 8, total: 90100, status: 'Confirmed', payment: 'Paid (Demo)' },
  { id: 'SOV-1044', villaId: 12, guest: 'Dev Malhotra', checkIn: '2026-12-26', checkOut: '2026-12-29', guests: 10, total: 115600, status: 'Confirmed', payment: 'Paid (Demo)' },
  { id: 'SOV-1041', villaId: 15, guest: 'Pooja Verma', checkIn: '2026-12-28', checkOut: '2027-01-02', guests: 9, total: 124000, status: 'Pending', payment: 'Pending (Demo)' },
  { id: 'SOV-1036', villaId: 17, guest: 'Siddharth Rao', checkIn: '2027-01-03', checkOut: '2027-01-06', guests: 8, total: 139000, status: 'Cancelled', payment: 'Refunded (Demo)' },
  ...initialBookings,
]

export const customers = [
  { id: 1, name: 'Vikas Rathod', email: 'customer@demo.com', city: 'Nashik', bookings: 5, spent: 408500, joined: '2025-03-14' },
  { id: 2, name: 'Neha Kapoor', email: 'neha@example.com', city: 'Mumbai', bookings: 3, spent: 312000, joined: '2025-06-02' },
  { id: 3, name: 'Vikram Rao', email: 'vikram@example.com', city: 'Hyderabad', bookings: 2, spent: 178000, joined: '2025-09-21' },
  { id: 4, name: 'Isha Jain', email: 'isha@example.com', city: 'Pune', bookings: 4, spent: 266500, joined: '2025-11-05' },
  { id: 5, name: 'Dev Malhotra', email: 'dev@example.com', city: 'Delhi', bookings: 1, spent: 115600, joined: '2026-02-18' },
  { id: 6, name: 'Pooja Verma', email: 'pooja@example.com', city: 'Jaipur', bookings: 2, spent: 143000, joined: '2026-04-09' },
]

export const owners = [
  { id: 1, name: 'Rajesh Kulkarni', email: 'owner@demo.com', properties: 3, commission: 15, payouts: 842000, status: 'Active' },
  { id: 2, name: 'Meenakshi Iyer', email: 'meenakshi@example.com', properties: 2, commission: 18, payouts: 530000, status: 'Active' },
  { id: 3, name: 'Harpreet Sandhu', email: 'harpreet@example.com', properties: 1, commission: 15, payouts: 215000, status: 'Active' },
  { id: 4, name: 'Thomas George', email: 'thomas@example.com', properties: 2, commission: 20, payouts: 398000, status: 'On Hold' },
]

export const payments = [
  { id: 'PAY-7781', booking: 'SOV-1050', guest: 'Neha Kapoor', amount: 176800, method: 'Card (Demo)', date: '2026-12-02', status: 'Success' },
  { id: 'PAY-7779', booking: 'SOV-1047', guest: 'Isha Jain', amount: 90100, method: 'UPI (Demo)', date: '2026-11-29', status: 'Success' },
  { id: 'PAY-7775', booking: 'SOV-1049', guest: 'Vikram Rao', amount: 154200, method: 'Card (Demo)', date: '2026-11-27', status: 'Pending' },
  { id: 'PAY-7770', booking: 'SOV-1036', guest: 'Siddharth Rao', amount: 139000, method: 'Net Banking (Demo)', date: '2026-11-20', status: 'Refunded' },
  { id: 'PAY-7764', booking: 'SOV-1042', guest: 'Vikas Rathod', amount: 128400, method: 'Card (Demo)', date: '2026-11-12', status: 'Success' },
]

export const coupons = [
  { id: 1, code: 'WELCOME10', discount: '10%', uses: 214, status: 'Active' },
  { id: 2, code: 'LONGSTAY15', discount: '15%', uses: 98, status: 'Active' },
  { id: 3, code: 'WEEKDAY20', discount: '20%', uses: 61, status: 'Active' },
  { id: 4, code: 'MONSOON30', discount: '30%', uses: 340, status: 'Expired' },
]

export const adminReviews = [
  { id: 1, guest: 'Meera S.', villa: 'Villa Aurelia', rating: 5, text: 'Spotless and spacious.', status: 'Published' },
  { id: 2, guest: 'Arjun K.', villa: 'The Emerald Retreat', rating: 4, text: 'Great pool, slow Wi-Fi.', status: 'Published' },
  { id: 3, guest: 'Sneha P.', villa: 'Coorg Mist Estate', rating: 3, text: 'Lovely place, check-in was delayed.', status: 'Pending' },
  { id: 4, guest: 'Rahul B.', villa: 'Sunset Cove', rating: 5, text: 'Best weekend ever!', status: 'Published' },
]

export const monthlyRevenue = [
  { m: 'Jan', v: 420 }, { m: 'Feb', v: 380 }, { m: 'Mar', v: 510 }, { m: 'Apr', v: 470 },
  { m: 'May', v: 620 }, { m: 'Jun', v: 540 }, { m: 'Jul', v: 690 }, { m: 'Aug', v: 730 },
  { m: 'Sep', v: 600 }, { m: 'Oct', v: 780 }, { m: 'Nov', v: 850 }, { m: 'Dec', v: 960 },
]

export const notifications = [
  { id: 1, title: 'Booking confirmed (demo)', text: 'Your stay at Villa Aurelia on Jan 10 is confirmed.', time: '2h ago', read: false },
  { id: 2, title: 'New offer', text: 'NEWYEAR25 gives you 25% off select villas.', time: '1d ago', read: false },
  { id: 3, title: 'Review reminder', text: 'How was Coorg Mist Estate? Share your thoughts.', time: '3d ago', read: true },
]

export const staffTasks = {
  arrivals: [
    { id: 1, guest: 'Neha Kapoor', villa: 'Azure Horizon', time: '2:00 PM', guests: 10, status: 'Expected' },
    { id: 2, guest: 'Isha Jain', villa: 'Monsoon Manor', time: '4:30 PM', guests: 8, status: 'Expected' },
    { id: 3, guest: 'Dev Malhotra', villa: 'Sunset Cove', time: '6:00 PM', guests: 10, status: 'Expected' },
  ],
  departures: [
    { id: 1, guest: 'Vikram Rao', villa: 'Lakeview Haveli', time: '11:00 AM', guests: 12, status: 'Pending' },
    { id: 2, guest: 'Pooja Verma', villa: 'Olive Grove Estate', time: '10:30 AM', guests: 9, status: 'Pending' },
  ],
  housekeeping: [
    { id: 1, villa: 'Villa Aurelia', task: 'Deep clean & linen change', assignee: 'Sunita', priority: 'High', status: 'In Progress' },
    { id: 2, villa: 'Casa Palmera', task: 'Pool cleaning', assignee: 'Ramesh', priority: 'Medium', status: 'Pending' },
    { id: 3, villa: 'Coorg Mist Estate', task: 'Garden maintenance', assignee: 'Lakshmi', priority: 'Low', status: 'Done' },
  ],
  maintenance: [
    { id: 1, villa: 'Sunset Cove', issue: 'AC not cooling in Bedroom 3', reported: 'Today', priority: 'High', status: 'Open' },
    { id: 2, villa: 'Pine Ridge Chalet', issue: 'Water heater servicing', reported: 'Yesterday', priority: 'Medium', status: 'In Progress' },
    { id: 3, villa: 'Monsoon Manor', issue: 'Replace pool light', reported: '2 days ago', priority: 'Low', status: 'Open' },
  ],
}
