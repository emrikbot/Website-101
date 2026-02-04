import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black font-sans">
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
          {/* Mobile Menu Button */}
          <button className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-5xl text-center">
          <h1 className="text-6xl md:text-8xl font-light leading-tight mb-8">
            We do not create the work.
          </h1>
          <p className="text-xl md:text-2xl text-black/60 mb-4">
            I believe we, in fact, are discoverers.
          </p>
          <p className="text-lg text-black/40 mb-12">
            — GLENN MURCUTT
          </p>
          <div className="text-sm text-black/50">
            29 years of Designing Hotels, Residential & Commercial Spaces
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-12">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-[4/3] bg-black/5 hover:bg-black/10 transition-colors flex items-center justify-center">
                <span className="text-black/30">Project {i}</span>
              </div>
            ))}
          </div>
          <Link
            href="/projects"
            className="inline-block mt-12 px-8 py-4 bg-black text-white hover:bg-black/80 transition-colors"
          >
            View All Projects
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 bg-black/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Interior Design', desc: 'Creating functional and aesthetic spaces' },
              { title: 'Spa & Wellness', desc: 'Holistic design approaches' },
              { title: 'Architecture', desc: 'Innovative building solutions' },
              { title: 'Product Design', desc: 'Furniture and object creation' },
            ].map((service, i) => (
              <div key={i} className="p-6 bg-white hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                <p className="text-black/60">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-black/10">
        <div className="max-w-7xl mx-auto text-center text-black/50 text-sm">
          <p>© 2026 Arketipo Design. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
