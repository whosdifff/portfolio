'use client'
import { useEffect, useRef } from 'react'

const FONT = { H: '10001100011000111111100011000110001', A: '01110100011000111111100011000110001', D: '11110100011000110001100011000111110', I: '11111001000010000100001000010011111', F: '11111100001000011110100001000010000', Q: '01110100011000110001101011001001101', B: '11110100011000111110100011000111110', L: '10000100001000010000100001000011111' }

// Retro game intro. Plays once per visit; tap to skip. The terminal command "intro" replays it.
export default function Intro({ first, last }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, g = cv.getContext('2d')
    let id = 0
    const stop = () => { cancelAnimationFrame(id); cv.style.display = 'none'; try { sessionStorage.setItem('intro', '1') } catch {} }
    const play = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return stop()
      cancelAnimationFrame(id)
      cv.style.display = 'block'
      const W = (cv.width = innerWidth), H = (cv.height = innerHeight), t0 = performance.now()
      const lines = ['> booting hadif.sys', '> decrypting portfolio ...... OK', '> loading camera roll ....... OK', '> starting game']
      const step = (now) => {
        const t = Math.max(0, now - t0) / 1000
        if (t > 3.8) return stop()
        g.clearRect(0, 0, W, H)
        g.textAlign = 'left'
        if (t < 2.7) { g.fillStyle = '#0b0b0b'; g.fillRect(0, 0, W, H) }
        if (t < 1.2) {
          g.fillStyle = '#d6ff3f'; g.font = `${W < 500 ? 13 : 18}px monospace`
          let n = Math.floor(t * 95)
          lines.forEach((l, i) => { if (n > 0) g.fillText(l.slice(0, n) + (n < l.length ? '█' : ''), 24, H * 0.35 + i * 32); n -= l.length })
        } else if (t < 2.7) {
          const p = Math.min(1, (t - 1.2) / 1.3)
          for (let i = 0; i < 60; i++) { g.fillStyle = i % 5 ? '#555' : '#d6ff3f'; g.fillRect((i * 137) % W, (i * 89 + t * (40 + (i % 3) * 40)) % H, 4, 4) }
          const words = [first.toUpperCase(), last.toUpperCase()]
          const cols = Math.max(...words.map((w) => w.length)) * 6 - 1
          const P = Math.max(3, Math.floor(Math.min(W / (cols + 5), H / 30)))
          words.forEach((word, row) => {
            const drop = Math.max(0, 1 - (t - 1.2 - row * 0.2) / 0.35)
            const x0 = Math.round((W - (word.length * 6 - 1) * P) / 2), y0 = Math.round(H / 2 - 9 * P + row * 9 * P - drop * H)
            ;[...word].forEach((c, n) => [...(FONT[c] || '1'.repeat(35))].forEach((v, k) => {
              if (v !== '1') return
              const x = x0 + (n * 6 + (k % 5)) * P, y = y0 + Math.floor(k / 5) * P
              g.fillStyle = '#4a5c10'; g.fillRect(x + P / 2, y + P / 2, P, P)
              g.fillStyle = row ? '#d6ff3f' : '#eee'; g.fillRect(x, y, P - 1, P - 1)
            }))
          })
          const bw = Math.min(W * 0.7, 400), x = (W - bw) / 2, y = H - 96
          g.strokeStyle = '#eee'; g.lineWidth = 3; g.strokeRect(x - 6, y - 6, bw + 12, 26)
          g.fillStyle = '#d6ff3f'
          for (let i = 0; i < Math.floor(p * 20); i++) g.fillRect(x + (i * bw) / 20, y, bw / 20 - 3, 14)
          g.textAlign = 'center'; g.font = 'bold 16px monospace'; g.fillStyle = '#eee'
          if (p < 1) g.fillText('LOADING WORLD 1-1', W / 2, H - 48)
          else if ((t * 8) % 2 < 1.3) g.fillText('▶ START!', W / 2, H - 48)
        } else {
          const u = (t - 2.7) / 1.1, B = Math.max(40, W / 16)
          for (let x = 0; x < W; x += B) for (let y = 0; y < H; y += B) {
            const k = 1 - Math.max(0, Math.min(1, (u - ((x / W + y / H) / 2) * 0.6) / 0.4))
            if (!k) continue
            g.fillStyle = k < 0.95 ? '#d6ff3f' : '#0b0b0b'
            g.fillRect(x + (B * (1 - k)) / 2, y + (B * (1 - k)) / 2, B * k + 1, B * k + 1)
          }
        }
        const flash = 1 - Math.abs(t - 2.7) / 0.18
        if (flash > 0) { g.globalAlpha = flash; g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.globalAlpha = 1 }
        id = requestAnimationFrame(step)
      }
      id = requestAnimationFrame(step)
    }
    cv.onclick = stop
    window.addEventListener('play-intro', play)
    let seen
    try { seen = sessionStorage.getItem('intro') } catch {}
    if (seen) stop()
    else play()
    return () => { cancelAnimationFrame(id); window.removeEventListener('play-intro', play) }
  }, [first, last])
  return <canvas ref={ref} aria-label="Intro. Tap to skip" className="fixed inset-0 z-[60] h-full w-full cursor-pointer touch-none" />
}
