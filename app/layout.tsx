import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MN Farm — Здоровье в каждой упаковке',
  description: 'MN Farm — фармацевтическая компания. Производство, оптовая и розничная продажа лекарственных препаратов.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body>{children}</body>
    </html>
  )
}
