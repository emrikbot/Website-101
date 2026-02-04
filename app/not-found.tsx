'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function NotFound() {
  useEffect(() => {
    document.title = '404 - Page Not Found | Arketipo Design';
  }, []);

  return (
    <div className="min-h-screen bg-white text-black font-sans flex flex-col items-center justify-center">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            ARKETIPO
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/projects" className="hover:text-black/70 transition-colors">
              Projects
            </Link>
            <Link href="/about" className="hover:text-black/70 transition-colors">
              About
            </Link>
            <Link href="/services" className="hover:text-black/70 transition-colors">
              Services
            </Link>
            <Link href="/contact" className="hover:text-black/70 transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* 404 Content */}
      <div className="text-center max-w-2xl px-6">
        <h1 className="text-9xl md:text-[12rem] font-light mb-8 text-black">
          404
        </h1>
        <h2 className="text-3xl md:text-4xl font-light mb-4">
          Page Not Found
        </h2>
        <p className="text-xl text-black/60 mb-8 leading-relaxed">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <Link
            href="/"
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-black text-white hover:bg-black/80 transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 font-medium">
              Back to Home
            </span>
          </Link>
          <Link
            href="/projects"
            className="group relative inline-flex items-center gap-3 px-8 py-4 border-2 border-black/20 hover:bg-black hover:text-white transition-all duration-300"
          >
            <span className="relative z-10 font-medium">
              Browse Projects
            </span>
          </Link>
        </div>

        {/* Helpful Links */}
        <div className="mt-16 pt-8 border-t border-black/10">
          <h3 className="text-xl font-semibold mb-6">
            Maybe you're looking for:
          </h3>
          <div className="space-y-4">
            {[
              { title: 'Our Projects', href: '/projects' },
              { title: 'Services We Offer', href: '/services' },
              { title: 'About Our Team', href: '/about' },
              { title: 'Get in Touch', href: '/contact' },
            ].map((link, i) => (
              <Link
                key={i}
                href={link.href}
                className="group block p-4 bg-black/5 hover:bg-black/10 transition-all rounded-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium group-hover:text-black transition-colors">
                    {link.title}
                  </span>
                  <svg className="w-5 h-5 text-black/40 group-hover:text-black transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7m0 0l-7 7 7 7M5 12h14" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-black/10 mt-24">
        <div className="max-w-7xl mx-auto text-center text-black/50 text-sm">
          <p>© 2026 Arketipo Design. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export const dynamic = 'force-static';
