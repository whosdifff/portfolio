'use client'
import { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const dark = mounted && resolvedTheme === 'dark'

  // The new theme grows out of the button in chunky steps
  const toggle = (e) => {
    const next = dark ? 'light' : 'dark'
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return setTheme(next)
    const b = e.currentTarget.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const t = document.startViewTransition(() => {
      const root = document.documentElement
      root.classList.remove('light', 'dark'); root.classList.add(next); root.style.colorScheme = next
      setTheme(next)
    })
    t.ready.then(() => document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 700, easing: 'steps(18)', pseudoElement: '::view-transition-new(root)' }))
  }

  return (
    <button onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition hover:bg-accent hover:text-black">
      <svg key={String(dark)} className="spin-in" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        {dark ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></> : <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />}
      </svg>
    </button>
  )
}
