import Link from 'next/link';
import { notFound } from 'next/navigation';
import { strapiClient, type StrapiProject } from '@/lib/strapi';

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

async function getProject(slug: string): Promise<StrapiProject | null> {
  try {
    const project = await strapiClient.getProjectBySlug(slug);
    return project;
  } catch (error) {
    console.error('Failed to fetch project:', error);
    return null;
  }
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(params.slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} | Arketipo Design`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.images.length > 0 ? [project.images[0].url] : [],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params.slug);

  if (!project) {
    notFound();
  }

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
      <section className="min-h-[60vh] flex items-center justify-center px-6 bg-black/5">
        <div className="max-w-5xl">
          <p className="text-black/40 mb-4">
            {project.category?.name}
          </p>
          <h1 className="text-5xl md:text-7xl font-light leading-tight mb-8">
            {project.title}
          </h1>
          <div className="flex gap-8 text-black/60 text-lg">
            {project.location && (
              <span>{project.location}</span>
            )}
            {project.year && (
              <>
                <span>•</span>
                <span>{project.year}</span>
              </>
            )}
            {project.client && (
              <>
                <span>•</span>
                <span>{project.client}</span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Project Description */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-black/70 leading-relaxed">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      {project.images && project.images.length > 0 && (
        <section className="py-16 px-6 bg-black/5">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.images.map((image, index) => (
                <div key={index} className="aspect-[4/3] overflow-hidden bg-black/10 hover:bg-black/20 transition-colors">
                  <img
                    src={image.url}
                    alt={image.alternativeText || project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-light mb-8">Project Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Design Excellence', desc: 'Award-winning design approach' },
              { title: 'Innovation', desc: 'Creative and unique solutions' },
              { title: 'Quality', desc: 'Premium materials and craftsmanship' },
              { title: 'Attention to Detail', desc: 'Meticulous planning and execution' },
            ].map((feature, index) => (
              <div key={index} className="p-6 bg-black/5">
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-black/60">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light mb-8">
            Start Your Project
          </h2>
          <p className="text-xl text-black/60 mb-8">
            Interested in creating something extraordinary with us?
          </p>
          <Link
            href="/contact"
            className="inline-block px-12 py-4 bg-black text-white hover:bg-black/80 transition-colors text-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Back to Projects */}
      <section className="py-12 px-6 border-t border-black/10">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-black/60 hover:text-black transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7 7m0 0l-7 7 7-7M5 12h14" />
            </svg>
            Back to All Projects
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
