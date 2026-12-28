import './globals.css'
import { Bodoni_Moda, Inter_Tight } from 'next/font/google'
import { profile } from '@/lib/data'
import Providers from '@/components/Providers'

const serif = Bodoni_Moda({ subsets: ['latin'], variable: '--font-serif', style: ['normal', 'italic'], adjustFontFallback: false })
const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-sans' })

export const metadata = {
  title: `${profile.first} ${profile.last} — Portfolio`,
  description: `Portfolio of ${profile.first} ${profile.last}: photography, creative work and technology.`,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`}>
      <body><Providers>{children}</Providers></body>
    </html>
  )
}
