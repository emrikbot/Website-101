import Link from 'next/link';

export default function ContactPage() {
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
      <section className="pt-32 pb-16 px-6 bg-black/5">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-light mb-8">Let's Talk</h1>
          <p className="text-xl text-black/60 max-w-2xl mx-auto">
            Have a project in mind? We'd love to hear about it.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-light mb-8">Send a Message</h2>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name *</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-black/20 focus:border-black focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-black/20 focus:border-black focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Project Type</label>
                  <select className="w-full px-4 py-3 border border-black/20 focus:border-black focus:outline-none transition-colors">
                    <option value="">Select project type</option>
                    <option value="hospitality">Hospitality</option>
                    <option value="commercial">Commercial</option>
                    <option value="residential">Residential</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <textarea
                    rows={6}
                    className="w-full px-4 py-3 border border-black/20 focus:border-black focus:outline-none transition-colors resize-y"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-black text-white hover:bg-black/80 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-light mb-8">Contact Information</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Address</h3>
                  <p className="text-black/70">
                    Istanbul, Turkey
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4">Email</h3>
                  <a
                    href="mailto:info@arketipo.com"
                    className="text-black/70 hover:text-black transition-colors"
                  >
                    info@arketipo.com
                  </a>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4">Phone</h3>
                  <a
                    href="tel:+902123456789"
                    className="text-black/70 hover:text-black transition-colors"
                  >
                    +90 212 345 67 89
                  </a>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4">Social</h3>
                  <div className="flex gap-4">
                    {[
                      { name: 'Instagram', url: '#' },
                      { name: 'LinkedIn', url: '#' },
                      { name: 'Behance', url: '#' },
                    ].map((social, i) => (
                      <a
                        key={i}
                        href={social.url}
                        className="px-4 py-2 border border-black/20 hover:bg-black hover:text-white transition-all"
                      >
                        {social.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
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
