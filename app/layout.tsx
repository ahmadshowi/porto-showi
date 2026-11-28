import type { Metadata } from 'next'
import { Syne, Space_Mono } from 'next/font/google'
import 'lenis/dist/lenis.css'
import './globals.css'
import { Analytics } from '@vercel/analytics/next'
import { siteDescription as description, siteTitle, siteUrl } from '@/lib/site'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Ahmad Showi',
    title: siteTitle,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs before paint so returning visitors never see a flash of the intro */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('intro-seen')==='1')document.documentElement.dataset.introSeen='1'}catch(e){}`,
          }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
