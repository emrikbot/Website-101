import Link from 'next/link';

export default function ServicesPage() {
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
          <h1 className="text-5xl md:text-6xl font-light mb-8">Our Services</h1>
          <p className="text-xl text-black/60 max-w-2xl">
            Comprehensive design solutions for hospitality, commercial, and residential spaces.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Interior Design',
                desc: 'Creating functional and aesthetic interior spaces that enhance user experience',
                icon: '🏠',
              },
              {
                title: 'Spa & Wellness',
                desc: 'Holistic design approaches for relaxation and wellness environments',
                icon: '🧘',
              },
              {
                title: 'Architecture',
                desc: 'Innovative building solutions combining aesthetics with functionality',
                icon: '🏗️',
              },
              {
                title: 'Product Design',
                desc: 'Creating furniture and objects that complement our interior spaces',
                icon: '🛋️',
              },
            ].map((service, i) => (
              <div
                key={i}
                className="group p-12 bg-black/5 hover:bg-black/10 hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-3xl font-semibold mb-4">{service.title}</h3>
                <p className="text-lg text-black/60 leading-relaxed">{service.desc}</p>
                <div className="mt-8 flex items-center gap-2 text-black/40 group-hover:text-black transition-colors">
                  <span>Learn More</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-6 bg-black/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-12">How We Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: '01',
                title: 'Discovery',
                desc: 'Understanding your vision, requirements, and constraints',
              },
              {
                step: '02',
                title: 'Design',
                desc: 'Creating concepts and detailed design solutions',
              },
              {
                step: '03',
                title: 'Execution',
                desc: 'Bringing designs to life with precision and care',
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-7xl font-light text-black/10 mb-4">{item.step}</div>
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                <p className="text-black/60">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-8">
            Ready to Start Your Project?
          </h2>
          <Link
            href="/contact"
            className="inline-block px-12 py-4 bg-black text-white hover:bg-black/80 transition-colors text-lg"
          >
            Get in Touch
          </Link>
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
