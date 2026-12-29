'use client'
import { useEffect, useRef } from 'react'

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Scroll bar, cursor label, click pixels, level-up messages, decode text, project slide and tilt
export default function Extras() {
  const bar = useRef(null), tag = useRef(null), toast = useRef(null)
  useEffect(() => {
    const calm = still(), off = new AbortController(), opt = { signal: off.signal, passive: true }
    const timers = new Set(), watchers = []

    const progress = () => { tag.current.style.opacity = 0; bar.current.style.width = Math.ceil((scrollY / (document.documentElement.scrollHeight - innerHeight || 1)) * 40) * 2.5 + '%' }
    addEventListener('scroll', progress, opt)
    progress()

    if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', (e) => {
      const t = e.target.closest?.('img[data-view], button[aria-label^="Open "]:not([aria-label="Open terminal"])') ? 'View' : e.target.closest?.('a, button') ? 'Open' : ''
      tag.current.textContent = t
      tag.current.style.opacity = t ? 1 : 0
      tag.current.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`
    }, opt)

    // level-up messages
    const names = { work: 'Selected Works', photography: 'Photography', experience: 'Experience', contact: 'Contact', about: 'About me' }
    const seen = new Set()
    let hide
    const levels = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting || seen.has(target.id)) return
      seen.add(target.id)
      const el = toast.current
      el.textContent = seen.size === 5 ? '★ ALL AREAS CLEARED!' : `★ LEVEL ${seen.size}/5: ${names[target.id]}`
      el.dataset.on = 'true'
      clearTimeout(hide)
      hide = setTimeout(() => (el.dataset.on = 'false'), 1800)
    }), { rootMargin: '-40% 0px -40% 0px' })
    Object.keys(names).forEach((id) => { const el = document.getElementById(id); if (el) levels.observe(el) })
    watchers.push(levels)

    if (!calm) {
      // pixel burst on click or tap
      addEventListener('click', (e) => {
        if (!e.clientX || e.target.closest?.('canvas')) return
        for (let i = 0; i < 14; i++) {
          const d = document.createElement('b'), a = (i / 14) * 6.28, r = 30 + Math.random() * 50
          d.className = 'bit'
          d.style.left = e.clientX + 'px'
          d.style.top = e.clientY + 'px'
          document.body.append(d)
          d.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px, ${Math.sin(a) * r + 20}px)`, opacity: 0 }], { duration: 550, easing: 'steps(8)' }).onfinish = () => d.remove()
        }
      }, opt)

      // text "decodes" on hover
      const decode = (el) => {
        const node = el.firstChild
        if (!node || node.nodeType !== 3 || el.dataset.busy) return
        const text = node.nodeValue
        let n = 0
        el.dataset.busy = '1'
        const t = setInterval(() => {
          n += 0.7
          node.nodeValue = [...text].map((c, i) => (i < n || c === ' ' ? c : '#%&$01<>/'[(Math.random() * 10) | 0])).join('')
          if (n > text.length) { clearInterval(t); timers.delete(t); delete el.dataset.busy }
        }, 30)
        timers.add(t)
      }
      addEventListener('pointerover', (e) => { const el = e.target.closest?.('header a, #work h3, #experience h3, #contact a'); if (el) decode(el) }, opt)

      // projects slide in from alternate sides
      const slide = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('slid')), { threshold: 0.1 })
      // watch every row that hasn't arrived yet (React runs effects twice in development)
      const rows = () => document.querySelectorAll('#work li:not(.slid)').forEach((li, i) => {
        if (!li.classList.contains('slide')) li.classList.add('slide', i % 2 ? 'from-r' : 'from-l')
        slide.observe(li)
      })
      rows()
      const added = new MutationObserver(rows)
      added.observe(document.getElementById('work'), { childList: true, subtree: true })
      watchers.push(slide, added)

      // project images tilt towards the mouse
      let tilted
      addEventListener('pointermove', (e) => {
        const el = e.pointerType === 'mouse' ? e.target.closest?.('#work img')?.parentElement : null
        if (tilted && tilted !== el) tilted.style.transform = ''
        tilted = el
        if (!el) return
        const r = el.getBoundingClientRect()
        el.style.transform = `perspective(700px) rotateY(${((e.clientX - r.x) / r.width - 0.5) * 10}deg) rotateX(${(0.5 - (e.clientY - r.y) / r.height) * 10}deg)`
      }, opt)
    }
    return () => { off.abort(); clearTimeout(hide); timers.forEach(clearInterval); watchers.forEach((w) => w.disconnect()) }
  }, [])

  return (
    <>
      <div ref={bar} aria-hidden="true" className="fixed left-0 top-0 z-40 h-1.5 w-0 bg-accent" />
      <div ref={tag} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[55] bg-accent px-2.5 py-1 text-xs font-semibold text-black opacity-0" />
      <div ref={toast} role="status" className="toast">{''}</div>
    </>
  )
}
