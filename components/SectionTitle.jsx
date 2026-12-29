'use client'
import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'

export default function SectionTitle({ n, children, caption }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setOn(e.isIntersecting))
    o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  let letter = 0
  return (
    <Reveal className="mb-14">
      <h2 ref={ref} aria-label={children} className={`drop ${on ? 'in' : ''} text-[clamp(2.5rem,11.5vw,11rem)] font-bold leading-[0.9] tracking-[-0.055em]`}>
        {String(children).split(' ').map((word, w) => (
          <span key={w} aria-hidden="true">{w > 0 && ' '}<span className="inline-block whitespace-nowrap">{[...word].map((c, i) => <i key={i} style={{ transitionDelay: `${letter++ * 40}ms` }}>{c}</i>)}</span></span>
        ))}
        <sup className="ml-2 align-top text-base font-semibold tracking-normal md:text-2xl">({n})</sup>
      </h2>
      {caption && <p className="mt-4 text-sm text-muted">{caption}</p>}
    </Reveal>
  )
}
