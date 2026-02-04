'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">ARKETIPO</div>
          <div className="hidden md:flex items-center gap-8">
            <a href="/projects" className="hover:text-black/70 transition-colors">Projects</a>
            <a href="/about" className="hover:text-black/70 transition-colors">About</a>
            <a href="/services" className="hover:text-black/70 transition-colors">Services</a>
            <a href="/contact" className="hover:text-black/70 font-semibold">Contact</a>
          </div>
        </div>
      </nav>

      {/* Page Header */}
      <section className="pt-32 pb-16 px-6 bg-black/5">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-light mb-8">Let's Talk</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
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
              {submitted ? (
                <div className="p-8 bg-green-50 text-center rounded-lg">
                  <div className="text-6xl mb-4">✓</div>
                  <p className="text-lg text-green-800">Thank you! Your message has been sent successfully.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-black/20 focus:border-black focus:outline-none transition-colors bg-white"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-black/20 focus:border-black focus:outline-none transition-colors bg-white"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Project Type</label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-black/20 focus:border-black focus:outline-none transition-colors bg-white"
                    >
                      <option value="">Select project type</option>
                      <option value="hospitality">Hospitality</option>
                      <option value="commercial">Commercial</option>
                      <option value="residential">Residential</option>
                      <option value="product">Product Design</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-black/20 focus:border-black focus:outline-none transition-colors resize-y bg-white"
                      placeholder="Tell us about your project..."
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-black text-white hover:bg-black/80 transition-colors text-lg"
                  >
                    Send Message
                  </button>
                </form>
              )}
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
                  <p className="text-sm text-black/50">
                    Our design studio is located in the heart of Istanbul, serving clients globally.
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
                  <p className="text-sm text-black/50">
                    For general inquiries and project proposals.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4">Phone</h3>
                  <a
                    href="tel:+902123456789"
                    className="text-black/70 hover:text-black transition-colors"
                  >
                    +90 212 345 67 89
                  </a>
                  <p className="text-sm text-black/50">
                    Mon-Fri, 9:00 - 18:00 (GMT+3)
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4">Social</h3>
                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="px-4 py-2 border border-black/20 hover:bg-black hover:text-white transition-all"
                    >
                      Instagram
                    </a>
                    <a
                      href="#"
                      className="px-4 py-2 border border-black/20 hover:bg-black hover:text-white transition-all"
                    >
                      LinkedIn
                    </a>
                    <a
                      href="#"
                      className="px-4 py-2 border border-black/20 hover:bg-black hover:text-white transition-all"
                    >
                      Behance
                    </a>
                  </div>
                  <p className="text-sm text-black/50 mt-2">
                    Follow our latest projects and insights.
                  </p>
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
