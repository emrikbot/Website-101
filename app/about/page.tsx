'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState('story');

  const tabs = [
    { id: 'story', label: 'Our Story' },
    { id: 'team', label: 'Our Team' },
    { id: 'values', label: 'Our Values' },
    { id: 'awards', label: 'Awards' },
  ];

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
            <Link href="/about" className="hover:text-black/70 transition-colors font-semibold">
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
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-light leading-tight mb-8">
            About Us
          </h1>
          <p className="text-xl text-black/60 max-w-2xl mx-auto">
            Creating spaces that inspire and transform lives through innovative design.
          </p>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-12 border-b border-black/10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-black text-black'
                    : 'border-transparent text-black/40 hover:text-black/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="py-8">
            {/* Story Tab */}
            {activeTab === 'story' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-4">Our Philosophy</h2>
                  <p className="text-lg text-black/70 leading-relaxed mb-6">
                    We believe that creating the right functional solutions for eligible projects makes spaces more peaceful and cheerful. Our approach combines innovation, aesthetics, and functionality to deliver exceptional design solutions.
                  </p>
                  <h2 className="text-3xl font-light mb-4">29 Years of Excellence</h2>
                  <p className="text-lg text-black/70 leading-relaxed">
                    For nearly three decades, Arketipo Design has been at the forefront of hospitality, commercial, and residential design. Our portfolio spans luxury hotels in Istanbul and Dubai to commercial spaces across Turkey.
                  </p>
                  <h2 className="text-3xl font-light mb-4">Global Impact</h2>
                  <p className="text-lg text-black/70 leading-relaxed">
                    Every project begins with understanding our client's vision, followed by meticulous planning and execution that brings ideas to life.
                  </p>
                </div>
              </div>
            )}

            {/* Team Tab */}
            {activeTab === 'team' && (
              <div className="space-y-8">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-light mb-4">Meet Our Team</h2>
                  <p className="text-black/60">The creative minds behind Arketipo Design</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    {
                      name: 'Senior Architect',
                      role: 'Principal Designer',
                      desc: '30+ years of architectural excellence',
                    },
                    {
                      name: 'Interior Design Director',
                      role: 'Creative Director',
                      desc: 'Award-winning interior design expert',
                    },
                    {
                      name: 'Project Manager',
                      role: 'Operations Lead',
                      desc: 'Expert in complex project coordination',
                    },
                    {
                      name: 'Senior Designer',
                      role: 'Lead Designer',
                      desc: 'Specialist in hospitality projects',
                    },
                    {
                      name: 'Design Assistant',
                      role: 'Junior Designer',
                      desc: 'Fresh perspective and creative energy',
                    },
                  ].map((member, i) => (
                    <div key={i} className="p-8 bg-black/5 rounded-lg">
                      <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                      <p className="text-black/50 font-medium mb-4">{member.role}</p>
                      <p className="text-black/70">{member.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Values Tab */}
            {activeTab === 'values' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-8">Our Core Values</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                      {
                        title: 'Innovation',
                        desc: 'Pushing boundaries and embracing new ideas',
                        icon: '🚀',
                      },
                      {
                        title: 'Excellence',
                        desc: 'Delivering exceptional quality in every project',
                        icon: '⭐',
                      },
                      {
                        title: 'Collaboration',
                        desc: 'Working closely with clients and partners',
                        icon: '🤝',
                      },
                      {
                        title: 'Integrity',
                        desc: 'Honest and transparent in all our dealings',
                        icon: '🎯',
                      },
                      {
                        title: 'Sustainability',
                        desc: 'Environmentally responsible design practices',
                        icon: '🌱',
                      },
                      {
                        title: 'Passion',
                        desc: 'Genuine enthusiasm for creating beautiful spaces',
                        icon: '💖',
                      },
                    ].map((value, i) => (
                      <div key={i} className="p-8 bg-white hover:shadow-lg transition-all rounded-lg">
                        <div className="text-5xl mb-6">{value.icon}</div>
                        <h3 className="text-2xl font-semibold mb-4">{value.title}</h3>
                        <p className="text-black/60 leading-relaxed">{value.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Awards Tab */}
            {activeTab === 'awards' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-8">Recognition & Awards</h2>
                  <p className="text-black/60 mb-8">50+ industry awards for design excellence</p>
                </div>
                <div className="space-y-4">
                  {[
                    { year: '2025', award: 'Best Hotel Design', project: 'Royal Resort Dubai', },
                    { year: '2024', award: 'Interior Design Excellence', project: 'Grand Istanbul Hotel', },
                    { year: '2023', award: 'Hospitality Project of the Year', project: 'Spa Palace Turkey', },
                    { year: '2022', award: 'Commercial Design Award', project: 'Istanbul Airport Terminal', },
                    { year: '2021', award: 'Best Residential Project', project: 'Villa Bosphorus', },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-6 p-6 bg-black/5 hover:bg-black/10 transition-colors rounded-lg">
                      <div className="flex-shrink-0 w-24 text-center">
                        <div className="text-3xl font-light text-black/40">{item.year}</div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold mb-2">{item.award}</h3>
                        <p className="text-black/60">{item.project}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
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
