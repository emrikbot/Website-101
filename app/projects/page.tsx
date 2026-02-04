'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { strapiClient, type StrapiProject } from '@/lib/strapi';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<StrapiProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Hospitality', 'Commercial', 'Product', 'Restaurant', 'Spa'];

  useEffect(() => {
    async function loadProjects() {
      try {
        setLoading(true);
        const filters: { category?: string } = {};
        if (selectedCategory !== 'All') {
          filters.category = selectedCategory;
        }

        const data = await strapiClient.getProjects({
          limit: 50,
          ...filters,
        });
        setProjects(data);
      } catch (error) {
        console.error('Failed to load projects:', error);
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, [selectedCategory]);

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
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 border border-black/20 hover:bg-black hover:text-white transition-all ${
                selectedCategory === category ? 'bg-black text-white' : ''
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="flex items-center justify-center py-24">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-black border-t-transparent"></div>
                <p className="mt-4 text-black/60">Loading projects...</p>
              </div>
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-black/60">No projects found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group relative aspect-[4/3] bg-black/5 overflow-hidden block"
                >
                  {/* Project Image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0">
                    <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                    <p className="text-sm opacity-80">{project.category?.name}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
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
