import { useState } from 'react'
import { Clock, Plus } from 'lucide-react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import Modal from '../components/Modal'
import { experiences } from '../data/content'
import { useToast } from '../context/ToastContext'
import { formatINR, todayISO } from '../utils/format'

export default function ExperiencesPage() {
  const toast = useToast()
  const [sel, setSel] = useState(null)
  const [date, setDate] = useState('')
  const [people, setPeople] = useState(2)
  const [err, setErr] = useState('')

  const request = () => {
    if (!date) { setErr('Please choose a date'); return }
    setErr('')
    toast.success(`Demo request sent for "${sel.title}" on ${date}. No real booking made.`)
    setSel(null); setDate(''); setPeople(2)
  }

  return (
    <>
      <PageHero eyebrow="Experiences" title="Beyond the stay" subtitle="Add private chefs, wellness, adventures and celebrations to your villa holiday." />
      <section className="section">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((e, i) => (
            <Reveal key={e.id} delay={(i % 3) * 0.08}>
              <article className="card group h-full overflow-hidden">
                <div className="aspect-[16/11] overflow-hidden"><Img id={e.image} alt={e.title} w={800} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" /></div>
                <div className="p-6">
                  <h2 className="text-xl">{e.title}</h2>
                  <p className="mt-2 text-sm text-charcoal-500">{e.desc}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <div><p className="font-serif text-xl font-bold text-forest">{formatINR(e.price)}</p><p className="flex items-center gap-1 text-xs text-charcoal-400"><Clock className="h-3 w-3" /> {e.duration}</p></div>
                    <button onClick={() => setSel(e)} className="btn-primary !px-4 !py-2.5"><Plus className="h-4 w-4" /> Request</button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Modal open={!!sel} onClose={() => setSel(null)} title={sel ? `Request: ${sel.title}` : ''} size="sm"
        footer={<><button className="btn-ghost" onClick={() => setSel(null)}>Cancel</button><button className="btn-gold" onClick={request}>Send demo request</button></>}>
        <div className="space-y-4">
          <div><label className="label" htmlFor="x-date">Preferred date</label><input id="x-date" type="date" min={todayISO()} value={date} onChange={(e) => setDate(e.target.value)} className="input" />{err && <p className="mt-1 text-xs text-red-600">{err}</p>}</div>
          <div><label className="label" htmlFor="x-people">Number of people</label><input id="x-people" type="number" min="1" max="20" value={people} onChange={(e) => setPeople(Number(e.target.value))} className="input" /></div>
          {sel && <p className="rounded-xl bg-beige p-3 text-sm">Estimated: <strong>{formatINR(sel.price * Math.max(1, people) / 2 + sel.price / 2)}</strong> (demo estimate only)</p>}
        </div>
      </Modal>
    </>
  )
}
