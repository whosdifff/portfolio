'use client'
import { useRef } from 'react'
import { useScrollFx } from './Fx'

export default function About({ profile }) {
  const text = useRef(null)
  // words darken one by one as you scroll
  useScrollFx(() => {
    const words = text.current.children
    const k = Math.max(0, (innerHeight * 0.85 - text.current.getBoundingClientRect().top) / (innerHeight * 0.55))
    ;[...words].forEach((w, i) => (w.style.opacity = 0.15 + 0.85 * Math.max(0, Math.min(1, k * words.length - i))))
  })

  return (
    <section id="about" className="mt-14 grid scroll-mt-16 md:mt-24 md:min-h-screen md:grid-cols-2">
      <div className="relative h-[70svh] md:h-auto">
        <img data-view="portrait" src={profile.portrait} alt={`Portrait of ${profile.first} ${profile.last}`} className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <div className="flex flex-col justify-between gap-16 px-6 py-10 md:px-16 md:py-14">
        <div className="flex items-start justify-between text-sm">
          <span className="underline underline-offset-4">{profile.first} {profile.last}</span>
          <sup className="font-semibold">(1)</sup>
        </div>
        <p ref={text} className="max-w-xl text-[clamp(1.8rem,3.4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{profile.statement.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>
        <dl className="grid grid-cols-[6rem_1fr] gap-y-1 text-sm">
          {[{ label: 'Email', value: profile.email, href: `mailto:${profile.email}` }, ...profile.links].map((c) => (
            <div key={c.label} className="contents">
              <dt className="font-medium">{c.label}</dt>
              <dd className="min-w-0 break-words"><a href={c.href} className="underline-offset-4 hover:underline">{c.value}</a></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
