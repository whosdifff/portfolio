'use client'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'

const nav = [['About', '#about'], ['Work', '#work'], ['Photography', '#photography'], ['Experience', '#experience'], ['Contact', '#contact']]

export default function Header({ name }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg text-sm">
      <div className="mx-auto flex min-h-[64px] max-w-[1600px] flex-wrap items-center px-5 md:px-10">
        <a href="#top" onClick={() => setOpen(false)} className="font-semibold">{name}</a>
        <div className="order-2 ml-auto md:order-3 md:ml-7"><ThemeToggle /></div>
        <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="nav" className="order-3 ml-2 min-h-[44px] rounded-full border border-line px-5 md:hidden">
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="nav" className={`${open ? 'flex' : 'hidden'} order-4 w-full flex-col pb-3 md:order-2 md:ml-auto md:flex md:w-auto md:flex-row md:gap-7 md:pb-0`}>
          {nav.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="py-3 underline-offset-4 hover:underline">{l}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
