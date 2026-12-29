'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Pixels, useScrollFx } from './Fx'
import { Shutter } from './Motion'
import { AnimatePresence, motion } from 'framer-motion'

export default function Album({ photos }) {
  const [cols, setCols] = useState(2)
  const grid = useRef(null)
  useEffect(() => {
    const m = window.matchMedia('(min-width: 1024px)')
    const set = () => setCols(m.matches ? 4 : 2)
    set()
    m.addEventListener('change', set)
    return () => m.removeEventListener('change', set)
  }, [])
  // neighbouring columns drift in opposite directions
  useScrollFx(() => {
    const r = grid.current.getBoundingClientRect()
    const k = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height)))
    ;[...grid.current.children].forEach((c, i) => (c.style.transform = `translateY(${(i % 2 ? 1 : -0.3) * k * 70}px)`))
  }, [cols])
  const [i, setI] = useState(null)
  const [dir, setDir] = useState(1)
  const go = useCallback((d) => { setDir(d); setI((v) => (v + d + photos.length) % photos.length) }, [photos.length])
  const open = i !== null

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setI(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open, go])

  return (
    <>
      <div ref={grid} className="flex items-start gap-4 pb-16">
        {Array.from({ length: cols }, (_, col) => (
        <div key={col} className="flex min-w-0 flex-1 flex-col gap-4">
        {photos.map((p, n) => n % cols === col && (
          <button key={n} onClick={() => { setDir(1); setI(n) }} className="group block w-full overflow-hidden text-left" aria-label={`Open ${p.title}`}>
            <Pixels className="w-full">
              <img src={p.src} alt={p.title} loading="lazy" className="block h-auto w-full transition duration-700 group-hover:scale-105" />
            </Pixels>
            <p className="mt-2 flex flex-wrap justify-between gap-x-2 text-sm"><span>{p.title}</span><span className="text-muted">{p.note}</span></p>
          </button>
        ))}
        </div>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label="Photo album"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-bg/95 backdrop-blur-md">
            <Shutter />
            <div className="flex items-center justify-between px-6 py-4 text-sm">
              <span className="text-muted tabular-nums">{i + 1} of {photos.length}</span>
              <button onClick={() => setI(null)} className="rounded-full border border-line px-4 py-1.5 transition hover:bg-accent hover:text-black">Close</button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
              <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg transition hover:bg-accent hover:text-black md:left-6">‹</button>
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.figure key={i} custom={dir} className="flex max-h-full flex-col items-center"
                  variants={{ in: (d) => ({ x: d * 60, opacity: 0 }), show: { x: 0, opacity: 1 }, out: (d) => ({ x: d * -60, opacity: 0 }) }}
                  initial="in" animate="show" exit="out" transition={{ duration: 0.3 }}
                  drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.3}
                  onDragEnd={(_, info) => { if (info.offset.x < -80) go(1); else if (info.offset.x > 80) go(-1) }}>
                  <img src={photos[i].src} alt={photos[i].title} draggable={false} className="max-h-[60dvh] max-w-full object-contain" />
                  <figcaption className="mt-4 text-center">
                    <span className="font-serif text-xl">{photos[i].title}</span>
                    <span className="block text-sm text-muted">{photos[i].note}</span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
              <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg transition hover:bg-accent hover:text-black md:right-6">›</button>
            </div>

            <div className="overflow-x-auto px-6 py-4"><div className="mx-auto flex w-max gap-2">
              {photos.map((p, n) => (
                <button key={n} onClick={() => { setDir(n > i ? 1 : -1); setI(n) }} aria-label={`Show ${p.title}`}
                  className={`h-14 w-14 shrink-0 overflow-hidden border-2 transition ${n === i ? 'border-accent' : 'border-transparent opacity-50 hover:opacity-100'}`}>
                  <img src={p.src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div></div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
