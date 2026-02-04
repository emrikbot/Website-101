import Link from 'next/link';
import HeroSection from '@/components/sections/HeroSection';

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
      <HeroSection />

      {/* Featured Projects */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-4">Featured Projects</h2>
          <p className="text-lg text-black/60 mb-8">
            Discover our latest hospitality, commercial, and residential projects.
          </p>
          <Link
            href="/projects"
            className="inline-block px-8 py-4 bg-black text-white hover:bg-black/80 transition-colors"
          >
            View All Projects
          </Link>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 px-6 bg-black/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-4">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Interior Design', desc: 'Creating functional and aesthetic spaces', icon: '🏠' },
              { title: 'Spa & Wellness', desc: 'Holistic design approaches', icon: '🧘' },
              { title: 'Architecture', desc: 'Innovative building solutions', icon: '🏗️' },
              { title: 'Product Design', desc: 'Creating furniture and objects', icon: '🛋️' },
            ].map((service, i) => (
              <div key={i} className="p-6 bg-white hover:shadow-xl transition-all cursor-pointer">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                <p className="text-black/60">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-light mb-12">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { value: '29+', label: 'Years of Experience' },
              { value: '200+', label: 'Projects Completed' },
              { value: '50+', label: 'Awards Won' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-8 bg-black/5 rounded-lg">
                <div className="text-6xl md:text-7xl font-light mb-4">{stat.value}</div>
                <div className="text-black/60 text-sm uppercase tracking-wider">{stat.label}</div>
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
