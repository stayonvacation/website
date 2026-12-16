import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Grid2x2, X } from 'lucide-react'
import Img from './Img'

export default function VillaGallery({ images, name }) {
  const [open, setOpen] = useState(false)
  const [idx, setIdx] = useState(0)
  const next = useCallback(() => setIdx((i) => (i + 1) % images.length), [images.length])
  const prev = useCallback(() => setIdx((i) => (i - 1 + images.length) % images.length), [images.length])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, next, prev])

  const openAt = (i) => { setIdx(i); setOpen(true) }

  return (
    <>
      {/* Mobile: swipeable carousel */}
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 sm:hidden">
        {images.map((id, i) => (
          <button key={id + i} onClick={() => openAt(i)} className="aspect-[4/3] w-[86%] shrink-0 snap-center overflow-hidden rounded-2xl" aria-label={`Open photo ${i + 1}`}>
            <Img id={id} alt={`${name} photo ${i + 1}`} w={800} eager={i === 0} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      {/* Tablet/desktop: mosaic */}
      <div className="relative hidden h-[28rem] grid-cols-4 grid-rows-2 gap-3 overflow-hidden rounded-3xl sm:grid lg:h-[34rem]">
        {images.slice(0, 5).map((id, i) => (
          <button
            key={id + i}
            onClick={() => openAt(i)}
            aria-label={`Open photo ${i + 1}`}
            className={`group relative overflow-hidden ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
          >
            <Img id={id} alt={`${name} photo ${i + 1}`} w={i === 0 ? 1400 : 700} eager={i === 0} sizes={i === 0 ? '50vw' : '25vw'} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </button>
        ))}
        <button onClick={() => openAt(0)} className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-forest shadow-soft backdrop-blur hover:bg-white">
          <Grid2x2 className="h-4 w-4" /> Show all {images.length} photos
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[95] flex flex-col bg-black/95" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex items-center justify-between p-4 text-white">
              <span className="text-sm">{idx + 1} / {images.length}</span>
              <button onClick={() => setOpen(false)} aria-label="Close gallery" className="rounded-full p-2 hover:bg-white/10"><X /></button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-2 sm:px-16">
              <button onClick={prev} aria-label="Previous photo" className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25 sm:left-6"><ChevronLeft /></button>
              <AnimatePresence mode="wait">
                <motion.div key={idx} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="max-h-full max-w-5xl">
                  <Img id={images[idx]} alt={`${name} photo ${idx + 1}`} w={1600} sizes="100vw" eager className="max-h-[78vh] w-auto rounded-2xl object-contain" />
                </motion.div>
              </AnimatePresence>
              <button onClick={next} aria-label="Next photo" className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25 sm:right-6"><ChevronRight /></button>
            </div>
            <div className="no-scrollbar flex justify-center gap-2 overflow-x-auto p-4">
              {images.map((id, i) => (
                <button key={id + i} onClick={() => setIdx(i)} aria-label={`Photo ${i + 1}`} className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 ${i === idx ? 'border-gold' : 'border-transparent opacity-60'}`}>
                  <Img id={id} alt="" w={200} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
