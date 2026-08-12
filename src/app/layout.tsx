import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/layout/theme-provider'
import { AppChrome } from '@/components/providers/app-chrome'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export const metadata: Metadata = {
  title: 'Masab Hassan | Software Engineer & IT Leader',
  description:
    'Premium portfolio of Masab Hassan — Software Engineer building Next.js, Node.js, and AI-powered systems for aviation and logistics.',
  openGraph: {
    title: 'Masab Hassan | Software Engineer',
    description: 'Building scalable software with precision and craft.',
    images: ['/images/profile-hero.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <AppChrome>{children}</AppChrome>
        </ThemeProvider>
      </body>
    </html>
  )
}
