import Link from 'next/link'

export default function InfrastructureSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our students have the talent, but lack the facilities
              </h2>
              <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                <p className="text-lg leading-relaxed">
                  Sports are more than games, they build "confidence, discipline, and opportunity"
                </p>
                <p className="text-lg leading-relaxed">
                  Your support will help us build an "Indoor Stadium, modern training spaces, <a href="/about" className="seo-link">sports scholarships in India</a>, and nutrition programs" giving every child the chance to shine. We ensure that talented rural athletes receive the support they need to excel through comprehensive training and education programs.
                </p>
                <p className="text-xl font-semibold text-primary-600">
                  Donate today turn hidden talent into tomorrow's champions.
                </p>
              </div>
              <div className="pt-4">
                <Link
                  href="/donate"
                  className="bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg inline-block"
                >
                  Donate Now
                </Link>
              </div>
            </div>

            {/* Video */}
            <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg">
              <video
                src="/Home Page/Media/SPOCO-Infra Video.mp4"
                controls
                className="w-full h-full object-cover"
                preload="metadata"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}









