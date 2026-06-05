import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-poppins',
})

export const metadata = {
  title: 'Free Pet Business Valuation Tool | PetBiz University',
  description: 'Find out what your pet business is worth. Get a free, personalized valuation estimate based on your financials, business type, and growth factors — in under 10 minutes.',
  metadataBase: new URL('https://value.petbizu.com'),
  openGraph: {
    title: 'What Is Your Pet Business Worth? | PetBiz University',
    description: 'Free valuation tool for pet business owners. Get your SDE/EBITDA estimate, valuation range, and improvement roadmap in under 10 minutes.',
    url: 'https://value.petbizu.com',
    siteName: 'PetBiz University',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'What Is Your Pet Business Worth?',
    description: 'Free valuation tool for pet business owners — SDE, EBITDA, multiples, and improvement tips.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
