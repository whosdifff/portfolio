'use client'
import { useEffect, useRef, useState } from 'react'
import { Shutter } from './Motion'

// Opens any <img data-view="group"> full screen. Images in one group can be browsed.
export default function Viewer() {
  const dialog = useRef(null), startX = useRef(null)
  const [view, setView] = useState(null) // { list, at }
  const step = (d) => setView((v) => v && { ...v, at: (v.at + d + v.list.length) % v.list.length })

  useEffect(() => {
    const tag = () => document.querySelectorAll('img[data-view]').forEach((el) => { el.tabIndex = 0; el.setAttribute('role', 'button'); el.style.cursor = 'zoom-in' })
    const open = (e) => {
      const el = e.target.closest?.('img[data-view]')
      if (!el || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return
      e.preventDefault()
      const all = [...document.querySelectorAll(`img[data-view="${el.dataset.view}"]`)]
      setView({ list: all.map((i) => ({ src: i.getAttribute('src'), alt: i.alt })), at: all.indexOf(el) })
    }
    tag()
    const o = new MutationObserver(tag)
    o.observe(document.body, { childList: true, subtree: true })
    document.addEventListener('click', open)
    document.addEventListener('keydown', open)
    return () => { o.disconnect(); document.removeEventListener('click', open); document.removeEventListener('keydown', open) }
  }, [])

  useEffect(() => {
    if (view && !dialog.current.open) dialog.current.showModal()
    document.documentElement.style.overflow = view ? 'hidden' : ''
  }, [view])

  const btn = 'min-h-[48px] min-w-[48px] rounded-full border border-white/40 px-5'
  const item = view?.list[view.at]
  return (
    <dialog ref={dialog} aria-label="Photo viewer" onClose={() => setView(null)}
      onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) }}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => { const d = e.clientX - startX.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1) }}
      className="m-0 h-full max-h-full w-full max-w-full touch-pan-y flex-col items-center justify-center gap-4 bg-black/95 p-4 text-white open:flex">
      {item && (
        <>
          <Shutter />
          <button onClick={() => dialog.current.close()} className={`${btn} absolute right-4 top-4`}>Close</button>
          <img src={item.src} alt={item.alt} draggable={false} className="max-h-[70vh] max-w-full object-contain" />
          <div className="flex items-center gap-4">
            <button onClick={() => step(-1)} aria-label="Previous photo" className={btn}>←</button>
            <span aria-live="polite">{view.at + 1} of {view.list.length}</span>
            <button onClick={() => step(1)} aria-label="Next photo" className={btn}>→</button>
          </div>
        </>
      )}
    </dialog>
  )
}
