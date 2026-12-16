import { useState } from 'react'
import { Mail, MapPin, Phone, Send } from 'lucide-react'
import PageHero from '../components/PageHero'
import { useToast } from '../context/ToastContext'

const empty = { name: '', email: '', phone: '', subject: 'Booking enquiry', message: '' }

export default function ContactPage() {
  const toast = useToast()
  const [f, setF] = useState(empty)
  const [errors, setErrors] = useState({})
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (f.name.trim().length < 2) er.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) er.email = 'Enter a valid email'
    if (f.message.trim().length < 10) er.message = 'Message should be at least 10 characters'
    setErrors(er)
    if (Object.keys(er).length) return
    toast.success('Message sent (demo). Nothing was transmitted anywhere.')
    setF(empty)
  }

  return (
    <>
      <PageHero eyebrow="Contact us" title="We'd love to hear from you" subtitle="Questions about a stay, a listing or a celebration? Send us a note." />
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            {[[Phone, 'Call us', '+91 7263 903 555'], [Mail, 'Email', 'info@stayonvacation.com'], [MapPin, 'Visit', 'F-10 5th Floor, The Spring Appt, DGP Nagar, Tagore Nagar, Nashik, Maharashtra-422006']].map(([Icon, t, v]) => (
              <div key={t} className="card flex items-center gap-4 p-5"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest text-gold"><Icon className="h-5 w-5" /></span><div><p className="text-xs uppercase tracking-wider text-charcoal-400">{t}</p><p className="font-semibold text-forest">{v}</p></div></div>
            ))}
            <div className="card p-5 text-sm text-charcoal-500"><p className="font-semibold text-forest">Support hours</p><p className="mt-1">Mon – Sun, 8:00 AM – 10:00 PM IST</p></div>
          </div>

          <form onSubmit={submit} noValidate className="card space-y-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div><label className="label" htmlFor="c-name">Name</label><input id="c-name" placeholder='Enter Your Name' className="input" value={f.name} onChange={set('name')} aria-invalid={!!errors.name} />{errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}</div>
              <div><label className="label" htmlFor="c-email">Email</label><input id="c-email" placeholder='Enter Your Email' type="email" className="input" value={f.email} onChange={set('email')} aria-invalid={!!errors.email} />{errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}</div>
              <div><label className="label" htmlFor="c-phone">Phone (optional)</label><input id="c-phone" placeholder='Enter Your Phone' className="input" value={f.phone} onChange={set('phone')} /></div>
              <div><label className="label" htmlFor="c-sub">Subject</label><select id="c-sub" className="input" value={f.subject} onChange={set('subject')}>{['Booking enquiry', 'List my villa', 'Support', 'Partnership'].map((s) => <option key={s}>{s}</option>)}</select></div>
            </div>
            <div><label className="label" htmlFor="c-msg">Message</label><textarea id="c-msg" rows={5} className="input" placeholder='Enter Your Message' value={f.message} onChange={set('message')} aria-invalid={!!errors.message} />{errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}</div>
            <button className="btn-primary"><Send className="h-4 w-4" /> Send message</button>
          </form>
        </div>
      </section>
    </>
  )
}
