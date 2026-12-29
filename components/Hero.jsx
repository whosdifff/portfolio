'use client'
import { useEffect, useRef } from 'react'
import { PixelTrail, Squeeze, useScrollFx } from './Fx'

// Position (%) and width (relative to the name size) of each hero photo
// x, y = laptop position (%). mx, my = phone position. d, p = laptop and phone width.
const layout = [
  { x: 11, y: 20, mx: 20, my: -55, p: 0.95, d: 0.62, ar: 'aspect-[3/4]' },
  { x: 25, y: 38, mx: 73, my: -72, p: 1.05, d: 0.66, ar: 'aspect-[4/3]' },
  { x: 90, y: 82, mx: 27, my: 168, p: 0.95, d: 0.56, ar: 'aspect-square' },
  { x: 73, y: 79, mx: 76, my: 152, p: 0.95, d: 0.6, ar: 'aspect-[3/4]' },
  { x: 22, y: 5, mx: 48, my: -112, p: 0.7, d: 0.42, ar: 'aspect-[4/5]' },
]

export default function Hero({ profile, images }) {
  const zoom = useRef(null), stage = useRef(null), box = useRef(null), veil = useRef(null)
  // shrinks the type if you change to a longer name
  const fit = Math.min(1, 5 / Math.max(profile.first.length, profile.last.length))
  const main = Math.min(2, images.length - 1) // the photo that fills the screen

  useScrollFx(() => {
    const W = stage.current.clientWidth, H = stage.current.clientHeight
    const p = Math.max(0, Math.min(1, (65 - zoom.current.getBoundingClientRect().top) / (zoom.current.offsetHeight - H)))
    const b = box.current
    b.querySelectorAll('[data-card]').forEach((el, i) => {
      const left = (el.offsetLeft / b.offsetWidth) * 100, top = (el.offsetTop / b.offsetHeight) * 100
      if (p > 0.02) el.style.translate = ''
      if (i === main) {
        const cover = Math.max(W / el.offsetWidth, H / el.offsetHeight) * 1.15
        const dx = W / 2 - el.offsetLeft, dy = H / 2 - (b.offsetTop + el.offsetTop)
        el.style.transform = `translate(-50%,-50%) translate(${dx * p}px,${dy * p}px) scale(${1 + (cover - 1) * p * p})`
        el.style.zIndex = p > 0.05 ? 15 : 10
      } else el.style.transform = `translate(-50%,-50%) translate(${(left - 48) * p * W * 0.06}px,${(top - 48) * p * H * 0.03}px)`
    })
    b.querySelectorAll('[data-word]').forEach((w, i) => (w.style.transform = `translateX(${(i ? -1 : 1) * p * W * 0.4}px)`))
    veil.current.style.opacity = Math.max(0, (p - 0.75) / 0.25)
  })

  // drag and throw the collage photos (only while at the top of the page)
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const stops = [...box.current.querySelectorAll('[data-card]')].map((el) => {
      let down = false, dragged = false, px = 0, py = 0, vx = 0, vy = 0, far = 0, id = 0
      const move = (dx, dy) => {
        const r = el.getBoundingClientRect()
        const [x = 0, y = 0] = el.style.translate.split(' ').map(parseFloat).map((n) => n || 0)
        dx = Math.max(Math.min(0, -r.left), Math.min(dx, Math.max(0, innerWidth - r.right)))
        dy = Math.max(Math.min(0, 70 - r.top), Math.min(dy, Math.max(0, innerHeight - r.bottom)))
        el.style.translate = `${x + dx}px ${y + dy}px`
      }
      el.onpointerdown = (e) => {
        dragged = false
        if (scrollY > 50) return
        down = true; far = vx = vy = 0; px = e.clientX; py = e.clientY
        cancelAnimationFrame(id)
        el.setPointerCapture(e.pointerId)
      }
      el.onpointermove = (e) => {
        if (!down) return
        vx = e.clientX - px; vy = e.clientY - py; px = e.clientX; py = e.clientY; far += Math.hypot(vx, vy)
        if (far > 6) { dragged = true; move(vx, vy) }
      }
      el.onpointerup = el.onpointercancel = () => {
        down = false
        const glide = () => { vx *= 0.92; vy *= 0.92; move(vx, vy); if (Math.hypot(vx, vy) > 0.5) id = requestAnimationFrame(glide) }
        if (dragged && !calm) glide()
      }
      // a drag must not open the photo viewer
      el.onclick = (e) => { if (dragged) { e.stopPropagation(); e.preventDefault() } }
      return () => cancelAnimationFrame(id)
    })
    return () => stops.forEach((s) => s())
  }, [images])

  const big = 'absolute block whitespace-nowrap font-serif font-medium uppercase leading-[0.85] tracking-tight'
  return (
    <section id="top" ref={zoom} className="h-[260svh] scroll-mt-16 motion-reduce:h-auto">
      <div ref={stage} className="sticky top-[65px] flex h-[calc(100svh-65px)] flex-col justify-center overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:py-48 md:motion-reduce:py-16">
        <div ref={box} style={{ '--fit': fit }} className="relative h-[1.85em] shrink-0 text-[calc(25vw*var(--fit))] md:text-[calc(min(21vw,40svh,22rem)*var(--fit))]">
          <h1 aria-label={`${profile.first} ${profile.last}`} className="pointer-events-none absolute inset-0 select-none">
            <span data-word className={`${big} right-[3%] top-0`}><Squeeze text={profile.first} /></span>
            <span data-word className={`${big} bottom-0 left-[1%]`}><Squeeze text={profile.last} /></span>
          </h1>
          {images.map((src, i) => {
            const c = layout[i % layout.length]
            return <img key={i} data-card data-view="hero" src={src} alt={`Collage photo ${i + 1}`} draggable={false}
              style={{ '--x': `${c.x}%`, '--y': `${c.y}%`, '--mx': `${c.mx}%`, '--my': `${c.my}%`, '--p': `${c.p}em`, '--d': `${c.d}em` }}
              className={`hero-card absolute left-[var(--mx)] top-[var(--my)] z-10 w-[var(--p)] cursor-grab md:left-[var(--x)] md:top-[var(--y)] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover shadow-xl md:w-[var(--d)] ${c.ar}`} />
          })}
        </div>
        <PixelTrail />
        <div ref={veil} className="pointer-events-none absolute inset-0 z-30 bg-bg opacity-0" />
      </div>
    </section>
  )
}
