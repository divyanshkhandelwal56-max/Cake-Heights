import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Cake Heights — Premium Designer Cakes in Jaipur',
  description:
    'A luxury cake design studio creating edible art for celebrations. Custom birthday, wedding, anniversary & theme cakes. Free delivery above ₹1500 in Jaipur.',
  keywords: 'Designer Cakes Jaipur, Custom Cakes Jaipur, Birthday Cakes Jaipur, Wedding Cakes Jaipur, Cake Delivery Jaipur, Luxury Cakes Jaipur',
  openGraph: {
    title: 'Cake Heights — Premium Designer Cakes in Jaipur',
    description: 'A luxury cake design studio creating edible art for celebrations.',
    siteName: 'Cake Heights',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} bg-[#FFF8F3]`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
