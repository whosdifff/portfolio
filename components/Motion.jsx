'use client'
import { useEffect, useRef } from 'react'
import { band } from '@/lib/band'

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Moving text band. Settings are in lib/band.js
export function Band() {
  const run = useRef(null)
  const { words, separator, background, color, speed, scrollBoost, tilt } = band
  useEffect(() => {
    if (still()) return
    let x = 0, last = scrollY, boost = 0, id = 0, width = 1
    const tick = () => {
      boost = boost * 0.92 + Math.abs(scrollY - last) * 0.12
      last = scrollY
      x = (x + speed + (scrollBoost ? Math.min(boost, 18) : 0)) % width
      run.current.style.transform = `translate3d(${-x}px, 0, 0)`
      id = requestAnimationFrame(tick)
    }
    // only animate while the band is on screen
    const o = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id)
      if (!e.isIntersecting) return
      width = run.current.offsetWidth / 8 || 1
      last = scrollY
      tick()
    })
    o.observe(run.current.parentElement)
    return () => { o.disconnect(); cancelAnimationFrame(id) }
  }, [speed, scrollBoost])
  return (
    <div aria-label={words.join(', ')} style={{ background, color, rotate: `${tilt}deg` }} className="-ml-[2%] mt-16 w-[104%] overflow-hidden whitespace-nowrap py-3.5 text-[clamp(24px,5vw,52px)] font-semibold tracking-tight">
      <div ref={run} aria-hidden="true" className="inline-block">{`${words.join(` ${separator} `)} ${separator} `.repeat(8)}</div>
    </div>
  )
}

// Film strip: rolls by itself, drag or swipe to move it
export function FilmRoll({ photos }) {
  const ref = useRef(null)
  useEffect(() => {
    const film = ref.current
    let px = null, held = false, pos = 0, dir = 1, id = 0
    const down = (e) => { held = true; if (e.pointerType === 'mouse') { px = e.clientX; film.setPointerCapture(e.pointerId) } }
    const move = (e) => { if (px !== null) { film.scrollLeft -= e.clientX - px; px = e.clientX } }
    const up = () => { px = null; held = false }
    const enter = () => (held = true)
    const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, pointerleave: up, pointerenter: enter }
    Object.entries(events).forEach(([n, f]) => film.addEventListener(n, f))
    const step = () => {
      const max = film.scrollWidth - film.clientWidth
      if (held) pos = film.scrollLeft
      else {
        pos += dir * 0.6
        if (pos >= max || pos <= 0) { dir = -dir; pos = Math.max(0, Math.min(max, pos)) }
        film.scrollLeft = pos
      }
      id = requestAnimationFrame(step)
    }
    const o = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id)
      if (e.isIntersecting && !still()) { pos = film.scrollLeft; step() }
    })
    o.observe(film)
    return () => { o.disconnect(); cancelAnimationFrame(id); Object.entries(events).forEach(([n, f]) => film.removeEventListener(n, f)) }
  }, [])
  return (
    <div ref={ref} tabIndex={0} aria-label="Film roll, scroll sideways" className="film">
      <div>
        {photos.map((p, i) => (
          <figure key={i}>
            <img src={p.src} alt={p.title} loading="lazy" draggable={false} />
            <figcaption>▶ {i + 1}A {p.title}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

// Camera shutter shown when a photo opens
export function Shutter() {
  return <div aria-hidden="true" className="shutter"><i /><i /></div>
}
