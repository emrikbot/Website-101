export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video/Image Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-black/90 to-black/85" />

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Shapes */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 left-1/4 w-48 h-48 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

        {/* Grid Lines */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full border border-white/10"
              style={{
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="mb-6 opacity-60 tracking-[0.2em] uppercase text-sm">
          Established 1997
        </div>

        <div className="space-y-8">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight leading-none mb-6">
            We Do Not Create Work.
          </h1>

          <h2 className="text-2xl md:text-4xl font-extralight leading-relaxed mb-12">
            We Believe, in Fact, Are Discoverers.
          </h2>

          <div className="inline-flex items-center gap-3 px-6 py-2 border border-white/20 rounded-full bg-white/5 backdrop-blur-sm">
            <p className="text-lg font-light">
              — GLENN MURCUTT
            </p>
          </div>

          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            29 Years of Designing Hotels, Residential & Commercial Spaces
          </p>

          <div className="flex flex-col md:flex-row gap-8 justify-center items-center mt-16">
            <a
              href="/projects"
              className="group relative inline-flex items-center gap-3 px-10 py-4 bg-white text-black hover:bg-white/90 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 font-medium group-hover:tracking-wider transition-all">
                View Our Projects
              </span>
              <div className="absolute inset-0 bg-black transform scale-0 group-hover:scale-100 transition-transform duration-300" />
            </a>
            <a
              href="/services"
              className="group relative inline-flex items-center gap-3 px-10 py-4 border-2 border-white/30 hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              <span className="relative z-10 font-medium">
                Our Services
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
