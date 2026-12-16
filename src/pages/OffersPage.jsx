import { Link } from 'react-router-dom'
import { Copy, Tag } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { offers } from '../data/content'
import { useToast } from '../context/ToastContext'

export default function OffersPage() {
  const toast = useToast()
  const copy = (code) => { navigator.clipboard?.writeText(code).catch(() => {}); toast.success(`Coupon ${code} copied. Apply it in the booking widget.`) }
  return (
    <>
      <PageHero eyebrow="Offers" title="Exclusive offers & coupons" subtitle="Copy a code and apply it when you book (demo coupons)." />
      <section className="section">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {offers.map((o, i) => (
            <Reveal key={o.id} delay={(i % 2) * 0.08}>
              <div className="card relative flex h-full flex-col gap-5 overflow-hidden p-6 sm:flex-row sm:items-center">
                <div className="grid h-28 w-28 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-gold to-[#f0c36a] text-center text-forest">
                  <div><p className="font-serif text-4xl font-bold">{o.discount}%</p><p className="text-xs font-semibold tracking-widest">OFF</p></div>
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl">{o.title}</h2>
                  <p className="mt-1 text-sm text-charcoal-500">{o.desc}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-charcoal-400"><Tag className="h-3 w-3" /> {o.valid}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button onClick={() => copy(o.code)} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-dashed border-forest/40 px-4 text-sm font-bold tracking-widest text-forest hover:bg-beige"><Copy className="h-4 w-4" /> {o.code}</button>
                    <Link to="/villas" className="btn-primary !px-5">Book now</Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
