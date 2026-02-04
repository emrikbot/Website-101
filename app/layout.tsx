import type { Metadata } from 'next';
import Link from 'next/link';
import { playfair, inter, arminGrotesk } from '@/lib/fonts';
import CustomCursor from '@/components/ui/CustomCursor';
import './globals.css';

export const metadata: Metadata = {
  title: 'Arketipo Design - Interior Design & Architecture',
  description: '29 years of creating hotels, residential and commercial spaces. We believe in making spaces more peaceful and cheerful through innovative design.',
  keywords: ['interior design', 'architecture', 'hospitality', 'commercial', 'spa', 'wellness'],
  openGraph: {
    title: 'Arketipo Design',
    description: 'Creating spaces that inspire',
    url: 'https://arketipo.com',
    siteName: 'Arketipo Design',
    images: [
      {
        url: 'https://arketipo.com/og-image.jpg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arketipo Design',
    description: '29 years of design excellence',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${arminGrotesk.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-sans antialiased bg-white text-black">
        <CustomCursor />

        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold tracking-tight font-playfair">
              ARKETIPO
            </Link>
            <div className="hidden md:flex items-center gap-8">
              <Link href="/projects" className="hover:text-black/70 transition-colors font-medium">
                Projects
              </Link>
              <Link href="/about" className="hover:text-black/70 transition-colors font-medium">
                About
              </Link>
              <Link href="/services" className="hover:text-black/70 transition-colors font-medium">
                Services
              </Link>
              <Link href="/contact" className="hover:text-black/70 transition-colors font-medium">
                Contact
              </Link>
            </div>
            {/* Mobile Menu Button */}
            <button className="md:hidden">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="pt-20">
          {children}
        </main>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-black/10">
          <div className="max-w-7xl mx-auto text-center">
            <div className="font-armin-grotesk text-sm text-black/50">
              <p>© 2026 Arketipo Design. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
