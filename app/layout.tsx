import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Christian Quilaton | Aspiring Software Engineer & AI Researcher',
  description: 'Aspiring Software Engineer & AI Researcher with hands-on experience in full-stack development, computer vision, and edge computing. Leading academic and commissioned projects from concept to deployment, building scalable systems, and contributing to AI training datasets for industry leaders.',
  keywords: ['Christian Quilaton', 'Software Engineer', 'AI Researcher', 'Full Stack Developer', 'Computer Vision', 'Edge Computing', 'Machine Learning', 'Portfolio'],
  authors: [{ name: 'Christian Quilaton' }],
  openGraph: {
    title: 'Christian Quilaton | Aspiring Software Engineer & AI Researcher',
    description: 'Aspiring Software Engineer & AI Researcher specializing in full-stack development, computer vision, and edge computing',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={`${inter.className} antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

