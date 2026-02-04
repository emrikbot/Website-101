import Link from 'next/link';

export default function ProjectsPage() {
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
        </div>
      </nav>

      {/* Page Header */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-light mb-8">Projects</h1>
          <p className="text-xl text-black/60 max-w-2xl">
            Our portfolio spans hospitality, commercial, product design, restaurant, and spa projects across the globe.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 px-6 border-b border-black/10">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-4">
          {['All', 'Hospitality', 'Commercial', 'Product', 'Restaurant', 'Spa'].map((filter) => (
            <button
              key={filter}
              className={`px-6 py-2 border border-black/20 hover:bg-black hover:text-white transition-all ${
                filter === 'All' ? 'bg-black text-white' : ''
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="group relative aspect-[4/3] bg-black/5 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
                  <h3 className="text-xl font-semibold mb-2">Project Title {i + 1}</h3>
                  <p className="text-sm opacity-80">Location, Year</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-12 px-8 py-4 bg-black text-white hover:bg-black/80 transition-colors mx-auto block">
            Load More
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-black/10 mt-24">
        <div className="max-w-7xl mx-auto text-center text-black/50 text-sm">
          <p>© 2026 Arketipo Design. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
