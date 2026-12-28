'use client'
import { useEffect, useRef, useState } from 'react'

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Runs fn on scroll and resize, unless the visitor asked for reduced motion
export function useScrollFx(fn, deps = []) {
  useEffect(() => {
    if (still()) return
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    window.addEventListener('resize', fn)
    return () => { window.removeEventListener('scroll', fn); window.removeEventListener('resize', fn) }
  }, deps)
}

// Letters squeeze as the pointer comes near
export function Squeeze({ text }) {
  const ref = useRef(null)
  useEffect(() => {
    if (still()) return
    const move = (e) => [...ref.current.children].forEach((el) => {
      const b = el.getBoundingClientRect()
      const f = Math.max(0, 1 - Math.hypot(e.clientX - b.x - b.width / 2, e.clientY - b.y - b.height / 2) / (b.height * 0.9))
      el.style.transform = `scale(${1 - f * 0.45}, ${1 + f * 0.07})`
    })
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return <span ref={ref} aria-hidden="true">{[...text].map((c, i) => <span key={i} className="inline-block whitespace-pre transition-transform duration-200">{c}</span>)}</span>
}

// Retro pixel trail over its parent element
export function PixelTrail() {
  const ref = useRef(null)
  useEffect(() => {
    if (still()) return
    const cv = ref.current, box = cv.parentElement, g = cv.getContext('2d')
    const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
    let trail = [], raf = 0
    const draw = (now) => {
      const W = box.clientWidth, H = box.clientHeight
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H }
      g.clearRect(0, 0, W, H)
      trail = trail.filter((q) => now - q.t < 900)
      const S = W < 768 ? 3 : 4, R = Math.max(30, Math.min(60, W * 0.04))
      g.fillStyle = '#ddd'
      for (const q of trail) {
        const life = 1 - (now - q.t) / 900, r = R * (0.4 + 0.6 * life)
        for (let i = Math.floor((q.x - r) / S); i * S < q.x + r; i++)
          for (let j = Math.floor((q.y - r) / S); j * S < q.y + r; j++)
            if ((1 - Math.hypot(i * S - q.x, j * S - q.y) / r) * life * 1.8 > (B[(i & 3) + (j & 3) * 4] + 0.5) / 16) g.fillRect(i * S, j * S, S, S)
      }
      raf = trail.length ? requestAnimationFrame(draw) : 0
    }
    const move = (e) => {
      const b = box.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, t = performance.now()
      const last = trail[trail.length - 1]
      const n = last ? Math.min(8, Math.floor(Math.hypot(x - last.x, y - last.y) / 16)) : 0
      for (let i = 1; i <= n; i++) trail.push({ x: last.x + ((x - last.x) * i) / (n + 1), y: last.y + ((y - last.y) * i) / (n + 1), t })
      trail.push({ x, y, t })
      trail = trail.slice(-60)
      if (!raf) raf = requestAnimationFrame(draw)
    }
    box.addEventListener('pointermove', move)
    box.addEventListener('pointerdown', move)
    return () => { cancelAnimationFrame(raf); box.removeEventListener('pointermove', move); box.removeEventListener('pointerdown', move) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 h-full w-full mix-blend-difference" />
}

export function useInView() {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); o.disconnect() } }, { rootMargin: '0px 0px -15% 0px' })
    o.observe(ref.current)
    return () => o.disconnect()
  }, [])
  return [ref, on]
}

// Image builds in from small square blocks
export function Pixels({ children, className = '' }) {
  const [ref, on] = useInView()
  return (
    <div ref={ref} className={`relative overflow-hidden bg-line ${className}`}>
      {children}
      <div aria-hidden="true" className={`pixels ${on ? 'on' : ''}`}>
        {Array.from({ length: 432 }, (_, i) => <i key={i} style={{ transitionDelay: `${((i * 137) % 432) / 600}s` }} />)}
      </div>
    </div>
  )
}
