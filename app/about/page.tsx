import Link from 'next/link';

export default function AboutPage() {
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

      {/* Hero Section */}
      <section className="min-h-[70vh] flex items-center justify-center px-6 bg-black/5">
        <div className="max-w-4xl text-center">
          <h1 className="text-5xl md:text-7xl font-light leading-tight mb-8">
            Creating Spaces,<br />Inspiring Lives
          </h1>
          <p className="text-xl text-black/60 max-w-2xl mx-auto">
            For over 29 years, Arketipo Design has been at the forefront of hospitality, commercial, and residential design.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-12">Our Story</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-black/70 leading-relaxed mb-6">
              We believe that creating the right functional solutions for the eligible projects makes spaces more peaceful and cheerful. Our approach combines innovation, aesthetics, and functionality to deliver exceptional design solutions.
            </p>
            <p className="text-lg text-black/70 leading-relaxed mb-6">
              From luxury hotels in Istanbul and Dubai to commercial spaces across Turkey, our portfolio reflects a commitment to excellence and attention to detail.
            </p>
            <p className="text-lg text-black/70 leading-relaxed">
              Every project begins with understanding our client's vision, followed by meticulous planning and execution that brings ideas to life.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-black/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-6xl md:text-7xl font-light mb-4">29+</div>
              <div className="text-lg text-black/60">Years of Experience</div>
            </div>
            <div className="text-center">
              <div className="text-6xl md:text-7xl font-light mb-4">200+</div>
              <div className="text-lg text-black/60">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-6xl md:text-7xl font-light mb-4">50+</div>
              <div className="text-lg text-black/60">Awards Won</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Innovation',
                desc: 'Pushing boundaries and embracing new ideas',
              },
              {
                title: 'Excellence',
                desc: 'Delivering exceptional quality in every project',
              },
              {
                title: 'Collaboration',
                desc: 'Working closely with clients and partners',
              },
            ].map((value, i) => (
              <div key={i} className="p-8 bg-black/5">
                <h3 className="text-2xl font-semibold mb-4">{value.title}</h3>
                <p className="text-black/60">{value.desc}</p>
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
