import type { Metadata } from 'next'
import './globals.css'
import { Inter, Montserrat } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' })

export const metadata: Metadata = {
  title: 'Kotiba Logo Studio',
  description: '??? ???? ??????? ???? kotiba - ????? ?????? ?????? ??????? ? ??????? ?? SVG/PNG',
  metadataBase: new URL('https://agentic-a2c951b7.vercel.app'),
  openGraph: {
    title: 'Kotiba Logo Studio',
    description: '???? ?????? ??????? ???? kotiba',
    url: 'https://agentic-a2c951b7.vercel.app',
    siteName: 'Kotiba Logo Studio',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="min-h-screen bg-white bg-grid">
        {children}
      </body>
    </html>
  )
}
