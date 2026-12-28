'use client'
import { Pixels } from './Fx'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Work({ projects }) {
  const [f, setF] = useState('All')
  const filters = ['All', ...[...new Set(projects.map((p) => p.kind))].sort()]
  const list = projects.filter((p) => f === 'All' || p.kind === f)
  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
        {filters.map((x) => (
          <button key={x} role="tab" aria-selected={f === x} onClick={() => setF(x)}
            className={`rounded-full border min-h-[44px] px-5 text-sm transition ${f === x ? 'border-ink bg-ink text-bg' : 'border-line text-muted hover:border-ink hover:text-ink'}`}>
            {x}
          </button>
        ))}
      </div>
      <ul>
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p) => (
            <motion.li key={p.title} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="group border-t border-line py-6">
              <div className="grid gap-5 md:grid-cols-[minmax(220px,1fr)_3fr] md:gap-8">
                <div className="flex flex-col items-start gap-2">
                  <h3 className="text-lg font-medium tracking-tight">{p.title}</h3>
                  <p className="max-w-[26ch] text-sm leading-snug text-muted">{p.blurb}</p>
                  <p className="text-xs text-muted">{p.kind}: {p.stack}</p>
                  {p.href && <a href={p.href} className="mt-2 rounded-sm border border-line px-4 py-3 text-xs transition group-hover:border-accent group-hover:bg-accent group-hover:text-black">View work</a>}
                </div>
                <div className="grid grid-cols-2 gap-2 md:grid-cols-[2fr_1fr] md:gap-3">
                  {p.images.map((src, n) => (
                    <Pixels key={n} className={`${n === 0 ? `col-span-2 aspect-[4/3] md:col-span-1 md:row-span-2 md:aspect-auto ${p.images.length === 1 ? 'md:col-span-2 md:aspect-[16/9]' : 'md:min-h-[260px]'}` : 'aspect-[4/3]'}`}>
                      <img data-view="work" src={src} alt={`${p.title}, image ${n + 1}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                    </Pixels>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}
