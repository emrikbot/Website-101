export default function PageSkeleton() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Skeleton */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="h-8 w-32 bg-black/5 rounded animate-pulse" />
          <div className="hidden md:flex items-center gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-8 w-20 bg-black/5 rounded animate-pulse" />
            ))}
          </div>
          <div className="h-8 w-8 bg-black/5 rounded animate-pulse" />
        </div>
      </nav>

      {/* Hero Skeleton */}
      <section className="min-h-screen flex items-center justify-center">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="h-20 w-3/4 mx-auto bg-black/5 rounded-lg animate-pulse" />
          <div className="h-12 w-full bg-black/5 rounded-lg animate-pulse" />
          <div className="h-12 w-2/3 mx-auto bg-black/5 rounded-lg animate-pulse" />
          <div className="flex gap-4 justify-center">
            <div className="h-12 w-40 bg-black/5 rounded-lg animate-pulse" />
            <div className="h-12 w-40 bg-black/5 rounded-lg animate-pulse" />
          </div>
        </div>
      </section>

      {/* Featured Projects Skeleton */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="h-12 w-64 bg-black/5 rounded-lg animate-pulse mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[4/3] bg-black/5 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      </section>

      {/* Services Skeleton */}
      <section className="py-24 px-6 bg-black/5">
        <div className="max-w-7xl mx-auto">
          <div className="h-12 w-48 bg-black/5 rounded-lg animate-pulse mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-48 p-6 bg-white rounded-lg animate-pulse">
                <div className="h-8 w-8 bg-black/10 rounded mb-4" />
                <div className="h-6 w-3/4 bg-black/10 rounded" />
                <div className="h-6 w-1/2 bg-black/10 rounded" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Skeleton */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="h-12 w-64 mx-auto bg-black/5 rounded-lg animate-pulse mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="text-center p-8 bg-black/5 rounded-lg animate-pulse">
                <div className="h-16 w-32 mx-auto bg-black/10 rounded mb-4" />
                <div className="h-4 w-1/2 mx-auto bg-black/10 rounded" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Skeleton */}
      <footer className="py-12 px-6 border-t border-black/10">
        <div className="max-w-7xl mx-auto">
          <div className="h-6 w-48 mx-auto bg-black/5 rounded animate-pulse" />
        </div>
      </footer>
    </div>
  );
}
