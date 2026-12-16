import { Link } from 'react-router-dom'
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from 'lucide-react'
import { Logo } from './Header'

const cols = [
  { title: 'Explore', links: [['Villas', '/villas'], ['Destinations', '/destinations'], ['Collections', '/collections'], ['Experiences', '/experiences'], ['Offers', '/offers']] },
  { title: 'Company', links: [['About Us', '/about'], ['Contact Us', '/contact'], ['List Your Villa', '/register'], ['Owner Login', '/login']] },
  { title: 'Account', links: [['Login', '/login'], ['Register', '/register'], ['Wishlist', '/wishlist'], ['My Bookings', '/my-bookings']] },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-900 pt-16 text-white/80">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald/20 blur-3xl" />
      <div className="container-x relative grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">Handpicked private villas for unforgettable escapes. Discover design-led stays, curated experiences and effortless hospitality.</p>
          <ul className="mt-6 space-y-2 text-sm">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> +91 7263 903 555</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /> info@stayonvacation.com</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> F-10 5th Floor, The Spring Appt, DGP Nagar, Tagore Nagar, Nashik, Maharashtra-422006 </li>
          </ul>
          {/* <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#!" onClick={(e) => e.preventDefault()} aria-label="Social link (demo)" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:bg-gold hover:text-forest"><Icon className="h-4 w-4" /></a>
            ))}
          </div> */}

          <div className="mt-6 flex gap-3">
            {[
              { Icon: Instagram, url: 'https://www.instagram.com/stayonvacationindia', label: 'Instagram' },
              { Icon: Facebook, url: 'https://www.facebook.com/Stayonvacationindia/?rdid=fgiodwSQELWPNTKd', label: 'Facebook' },
              { Icon: Twitter, url: 'https://twitter.com', label: 'Twitter' },
              { Icon: Youtube, url: 'https://youtube.com', label: 'YouTube' },
            ].map(({ Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit us on ${label}`}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 transition hover:bg-gold hover:text-forest"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest !text-gold">{c.title}</h4>
            <ul className="space-y-2.5 text-sm">
              {c.links.map(([label, to]) => <li key={label}><Link to={to} className="transition hover:text-gold">{label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="relative border-t border-white/10 py-6">
        <div className="container-x flex flex-col items-center justify-between gap-2 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Stay On Vacation. Frontend demo. No real bookings or payments.</p>
          <p>Demo project · Static data only</p>
        </div>
      </div>
    </footer>
  )
}
