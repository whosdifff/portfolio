'use client'
import { useRef } from 'react'
import { useInView, useScrollFx } from './Fx'

function Job({ children }) {
  const [ref, on] = useInView()
  return <div ref={ref} className={`transition duration-500 motion-reduce:translate-x-0 motion-reduce:opacity-100 ${on ? '' : 'translate-x-6 opacity-25'}`}>{children}</div>
}

export default function Experience({ items }) {
  const box = useRef(null), line = useRef(null)
  useScrollFx(() => {
    const r = box.current.getBoundingClientRect()
    line.current.style.transform = `scaleY(${Math.max(0, Math.min(1, (innerHeight * 0.7 - r.top) / r.height))})`
  })
  return (
    <div ref={box} className="relative overflow-x-clip pl-5 md:pl-8">
      <div ref={line} className="absolute left-0 top-0 h-full w-1.5 origin-top bg-accent" />
      {items.map((e, n) => (
        <Job key={n}>
          <article className="grid items-start gap-6 border-t border-line py-8 md:grid-cols-[1fr_1.2fr] md:gap-12">
            <figure className={n % 2 ? 'md:order-2' : ''}>
              <div className="aspect-[4/3] overflow-hidden bg-line">
                <img data-view="experience" src={e.image} alt={e.caption || e.role} loading="lazy" className="h-full w-full object-cover" />
              </div>
              {e.caption && <figcaption className="mt-2 text-xs text-muted">{e.caption}</figcaption>}
            </figure>
            <div>
              <p className="text-sm text-muted">{e.period}</p>
              <h3 className="mt-2 text-3xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-4xl">{e.role}</h3>
              <p className="mt-2 text-sm font-medium">{e.org}</p>
              <ul className="mt-5 max-w-md space-y-2 text-sm leading-relaxed text-muted">
                {e.points.map((p, k) => <li key={k}>{p}</li>)}
              </ul>
            </div>
          </article>
        </Job>
      ))}
    </div>
  )
}
