import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Emmanuel Abregú — Full Stack Developer',
  description: 'Full Stack Developer & Designer committed to crafting custom web solutions.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
