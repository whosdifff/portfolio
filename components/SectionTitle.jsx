import Reveal from './Reveal'

export default function SectionTitle({ n, children, caption }) {
  return (
    <Reveal className="mb-14">
      <h2 className="text-[clamp(2.5rem,11.5vw,11rem)] font-bold leading-[0.9] tracking-[-0.055em]">
        {children}
        <sup className="ml-2 align-top text-base font-semibold tracking-normal md:text-2xl">({n})</sup>
      </h2>
      {caption && <p className="mt-4 text-sm text-muted">{caption}</p>}
    </Reveal>
  )
}
