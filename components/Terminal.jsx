'use client'
import { useEffect, useRef, useState } from 'react'

// Hidden terminal: press the ` key or the >_ button in the footer
export default function Terminal({ profile, projects }) {
  const dialog = useRef(null), input = useRef(null), log = useRef(null)
  const [lines, setLines] = useState(['Welcome, visitor. Type help.'])
  const text = {
    help: 'about  projects  contact  photos  intro  clear  exit',
    about: profile.statement,
    projects: projects.map((p) => `${p.title}: ${p.blurb}`).join('\n'),
    contact: profile.email,
  }
  const open = () => { if (!document.querySelector('dialog[open], [aria-label="Photo album"]')) { dialog.current.showModal(); input.current.focus() } }
  useEffect(() => {
    const key = (e) => { if ((e.key === '`' || e.key === '~') && !dialog.current.open) { e.preventDefault(); open() } }
    addEventListener('keydown', key)
    return () => removeEventListener('keydown', key)
  }, [])
  useEffect(() => { log.current.scrollTop = log.current.scrollHeight }, [lines])

  const run = (e) => {
    e.preventDefault()
    const c = input.current.value.trim().toLowerCase()
    input.current.value = ''
    if (!c) return
    if (c === 'clear') return setLines([])
    if (c === 'exit') return dialog.current.close()
    if (c === 'photos' || c === 'intro') {
      dialog.current.close()
      if (c === 'photos') document.getElementById('photography').scrollIntoView()
      else dispatchEvent(new Event('play-intro'))
      return
    }
    setLines((l) => [...l, '> ' + c, Object.hasOwn(text, c) ? text[c] : 'command not found. Try help.'])
  }

  return (
    <>
      <button onClick={open} aria-label="Open terminal" className="min-h-[44px] border border-current px-3 font-mono text-xs">&gt;_</button>
      <dialog ref={dialog} aria-label="Terminal" className="w-[min(92vw,560px)] border-2 border-accent bg-[#0b0b0b] p-4 font-mono text-sm text-accent backdrop:bg-black/60">
        <button onClick={() => dialog.current.close()} className="min-h-[44px] border border-accent px-3">Close</button>
        <div ref={log} aria-live="polite" className="h-[min(46vh,300px)] overflow-auto whitespace-pre-wrap break-words py-2">{lines.join('\n')}</div>
        <form onSubmit={run}>
          <input ref={input} aria-label="Command" autoComplete="off" autoCapitalize="off" spellCheck="false" placeholder="type help" className="w-full border-t border-accent/40 bg-transparent pt-3 text-base outline-none" />
        </form>
      </dialog>
    </>
  )
}
