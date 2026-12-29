import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import SectionTitle from '@/components/SectionTitle'
import Work from '@/components/Work'
import Album from '@/components/Album'
import Experience from '@/components/Experience'
import Reveal from '@/components/Reveal'
import Viewer from '@/components/Viewer'
import Intro from '@/components/Intro'
import Extras from '@/components/Extras'
import Terminal from '@/components/Terminal'
import { Band, FilmRoll } from '@/components/Motion'
import { Squeeze } from '@/components/Fx'
import { profile, heroImages, projects, photos, experience } from '@/lib/data'

const wrap = 'mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-28'

export default function Home() {
  const name = `${profile.first} ${profile.last}`
  return (
    <>
      <Header name={name} />
      <Intro first={profile.first} last={profile.last} />
      <Extras />
      <Viewer />
      <main>
        <Hero profile={profile} images={heroImages} />
        <About profile={profile} />
        <div className="overflow-x-clip py-4"><Band words={['Photography', 'Code', 'Cybersecurity']} /></div>
        <section id="work" className={`${wrap} scroll-mt-16 overflow-x-clip`}>
          <SectionTitle n={2} caption={String(profile.year)}>Selected Works</SectionTitle>
          <Work projects={projects} />
        </section>
        <section id="photography" className={`${wrap} scroll-mt-16`}>
<SectionTitle n={3} caption={<>Select a photo to open the album. Use the arrow keys or swipe to browse. Visit <a href="https://www.instagram.com/itu.hadif" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">@itu.hadif</a> on Instagram.</>}>Photography</SectionTitle>
          <Album photos={photos} />
        </section>
        <FilmRoll photos={photos} />
        <section id="experience" className={`${wrap} scroll-mt-16`}>
          <SectionTitle n={4} caption="Where I’m learning and what I practise.">Experience</SectionTitle>
          <Experience items={experience} />
        </section>
        <section id="contact" className={`${wrap} scroll-mt-16 pb-12`}>
          <Reveal>
            <p className="text-sm text-muted">{profile.availability}</p>
            <a href={`mailto:${profile.email}`} className="mt-4 block [overflow-wrap:anywhere] text-[clamp(2rem,8vw,7rem)] font-bold leading-none tracking-[-0.05em] underline-offset-8 hover:underline" aria-label={profile.email}><Squeeze text={profile.email} /></a>
            <div className="mt-16 flex flex-wrap gap-6 border-t border-line pt-6 text-sm">
              {profile.links.map((l) => <a key={l.label} href={l.href} className="underline-offset-4 hover:underline">{l.label}</a>)}
              <span className="ml-auto text-muted">© {profile.year} {name}, {profile.location}</span>
              <Terminal profile={profile} projects={projects} />
            </div>
          </Reveal>
        </section>
      </main>
    </>
  )
}
