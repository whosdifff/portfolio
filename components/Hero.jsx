'use client'
import { useRef } from 'react'
import { PixelTrail, Squeeze, useScrollFx } from './Fx'

// Position (%) and width (relative to the name size) of each hero photo
const layout = [
  { left: 30, top: 38, p: 1.25, d: 0.76, ar: 'aspect-[3/4]' },
  { left: 40, top: 52, p: 1.33, d: 0.86, ar: 'aspect-[4/3]' },
  { left: 50, top: 32, p: 1.17, d: 0.67, ar: 'aspect-square' },
  { left: 60, top: 50, p: 1.25, d: 0.76, ar: 'aspect-[3/4]' },
  { left: 47, top: 66, p: 1.09, d: 0.62, ar: 'aspect-[4/5]' },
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
      const c = layout[i % layout.length]
      if (i === main) {
        const cover = Math.max(W / el.offsetWidth, H / el.offsetHeight) * 1.15
        const dx = W / 2 - (b.offsetWidth * c.left) / 100, dy = H / 2 - (b.offsetTop + (b.offsetHeight * c.top) / 100)
        el.style.transform = `translate(-50%,-50%) translate(${dx * p}px,${dy * p}px) scale(${1 + (cover - 1) * p * p})`
        el.style.zIndex = p > 0.05 ? 15 : 10
      } else el.style.transform = `translate(-50%,-50%) translate(${(c.left - 48) * p * W * 0.06}px,${(c.top - 48) * p * H * 0.03}px)`
    })
    b.querySelectorAll('[data-word]').forEach((w, i) => (w.style.transform = `translateX(${(i ? -1 : 1) * p * W * 0.4}px)`))
    veil.current.style.opacity = Math.max(0, (p - 0.75) / 0.25)
  })

  const big = 'absolute block whitespace-nowrap font-serif font-medium uppercase leading-[0.85] tracking-tight'
  return (
    <section id="top" ref={zoom} className="h-[260svh] scroll-mt-16 motion-reduce:h-auto">
      <div ref={stage} className="sticky top-[65px] flex h-[calc(100svh-65px)] flex-col justify-center overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:py-16">
        <div ref={box} style={{ '--fit': fit }} className="relative h-[1.85em] shrink-0 text-[calc(25vw*var(--fit))] md:text-[calc(min(21vw,40svh,22rem)*var(--fit))]">
          <h1 aria-label={`${profile.first} ${profile.last}`} className="pointer-events-none absolute inset-0 select-none">
            <span data-word className={`${big} right-[3%] top-0`}><Squeeze text={profile.first} /></span>
            <span data-word className={`${big} bottom-0 left-[1%]`}><Squeeze text={profile.last} /></span>
          </h1>
          {images.map((src, i) => {
            const c = layout[i % layout.length]
            return <img key={i} data-card data-view="hero" src={src} alt={`Collage photo ${i + 1}`} draggable={false}
              style={{ left: `${c.left}%`, top: `${c.top}%`, '--p': `${c.p}em`, '--d': `${c.d}em` }}
              className={`absolute z-10 w-[var(--p)] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover shadow-xl md:w-[var(--d)] ${c.ar}`} />
          })}
        </div>
        <PixelTrail />
        <div ref={veil} className="pointer-events-none absolute inset-0 z-30 bg-bg opacity-0" />
      </div>
    </section>
  )
}
