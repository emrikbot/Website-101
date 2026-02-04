import type { Metadata } from 'next';
import Link from 'next/link';

interface StrapiService {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  icon?: string;
  order: number;
}

async function getServices(): Promise<StrapiService[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/services`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) throw new Error('Failed to fetch services');
    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error('Failed to fetch services:', error);
    return [];
  }
}

export default async function ServicesPage() {
  const services = await getServices();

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
            <Link href="/services" className="hover:text-black/70 transition-colors font-semibold">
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
          <h1 className="text-5xl md:text-6xl font-light mb-4">Our Services</h1>
          <p className="text-xl text-black/60 max-w-2xl">
            Comprehensive design solutions for hospitality, commercial, and residential spaces.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group relative"
              >
                <div className="p-12 bg-black/5 hover:bg-black/10 hover:shadow-2xl transition-all duration-300">
                  <div className="text-6xl mb-6">{service.icon || '🎨'}</div>
                  <h3 className="text-3xl font-semibold mb-4 group-hover:text-black transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-lg text-black/60 leading-relaxed mb-8">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-2 text-black/40 group-hover:text-black transition-colors">
                    <span className="font-medium">Learn More</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m-4-4H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 px-6 bg-black/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-12">How We Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                step: '01',
                title: 'Discovery',
                desc: 'Understanding your vision, requirements, and constraints through in-depth consultation',
              },
              {
                step: '02',
                title: 'Design',
                desc: 'Creating innovative concepts and detailed design solutions tailored to your needs',
              },
              {
                step: '03',
                title: 'Execution',
                desc: 'Bringing designs to life with precision, care, and attention to detail',
              },
              {
                step: '04',
                title: 'Delivery',
                desc: 'Final review, installation support, and ensuring your vision becomes reality',
              },
              {
                step: '05',
                title: 'Support',
                desc: 'Ongoing partnership to ensure your space continues to inspire and evolve',
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-7xl font-light text-black/10 mb-6">{item.step}</div>
                <h3 className="text-2xl font-semibold mb-6">{item.title}</h3>
                <p className="text-black/60 leading-relaxed">{item.desc}</p>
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
          <p className="text-xl text-black/60 mb-8">
            Let's create something extraordinary together.
          </p>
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
