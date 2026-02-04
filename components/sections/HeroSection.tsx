'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black/95 to-black/90" />

      {/* Decorative Animated Elements */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5, scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-40 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4, scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-40 left-1/4 w-48 h-48 bg-white/5 rounded-full blur-3xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6, scale: [1, 1.15, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid Lines */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-full bg-white/20"
            initial={{ width: '0%' }}
            animate={{ width: '100%', opacity: [0.2, 0.5, 0.2] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut"
            }}
            style={{
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            initial={{ y: Math.random() * 100, x: Math.random() * 100, opacity: 0 }}
            animate={{
              y: [null, Math.random() * 100],
              x: [null, Math.random() * 100],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 5 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.div
          className="mb-6 opacity-0"
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p className="text-white/40 tracking-[0.2em] uppercase text-sm">
            Established 1997
          </p>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-extralight leading-none mb-6 text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
        >
          We Do Not Create Work.
        </motion.h1>

        <motion.h2
          className="text-2xl md:text-4xl font-extralight leading-relaxed mb-12 text-white/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          We Believe, in Fact, Are Discoverers.
        </motion.h2>

        <motion.div
          className="inline-flex items-center gap-3 px-6 py-2 border border-white/20 rounded-full bg-white/10 backdrop-blur-sm"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.3)' }}
          transition={{ duration: 0.5, delay: 1.5 }}
        >
          <p className="text-lg font-light text-white">
            — GLENN MURCUTT
          </p>
        </motion.div>

        <motion.p
          className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
        >
          29 Years of Designing Hotels, Residential & Commercial Spaces
        </motion.p>

        <motion.div
          className="flex flex-col md:flex-row gap-8 justify-center items-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.5, ease: "easeOut" }}
        >
          <motion.a
            href="/projects"
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-white text-black hover:bg-white/90 transition-all duration-300 overflow-hidden"
            whileHover={{ scale: 1.02 }}
          >
            <span className="relative z-10 font-medium group-hover:tracking-wider transition-all">
              View Our Projects
            </span>
            <motion.div
              className="absolute inset-0 bg-black"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            />
          </motion.a>

          <motion.a
            href="/services"
            className="group relative inline-flex items-center gap-3 px-10 py-4 border-2 border-white/30 hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            whileHover={{ scale: 1.02, borderColor: 'rgba(255,255,255,0.5)' }}
          >
            <span className="relative z-10 font-medium">
              Our Services
            </span>
            <motion.div
              className="absolute inset-0 bg-white/10"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg className="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7 7m7-7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
