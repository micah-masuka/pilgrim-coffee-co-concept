import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-body',
})

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-display',
})

export const metadata: Metadata = {
  title: 'Pilgrim Coffee Co. | Zimbabwean Coffee Roastery',
  description: 'Exceptional Zimbabwean coffee at origin. A modern coffee roastery and bar in Bulawayo, celebrating local coffee culture and community.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-pilgrim-offwhite text-gray-900">
        {children}
      </body>
    </html>
  )
} 