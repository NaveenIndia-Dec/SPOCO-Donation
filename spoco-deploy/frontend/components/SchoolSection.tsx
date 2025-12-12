import Image from 'next/image'
import Link from 'next/link'

export default function SchoolSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative h-96 md:h-[500px] rounded-lg overflow-hidden shadow-lg">
              <Image
                src={encodeURI('/Home Page/Media/Alumni Wall.JPG')}
                alt="Sports scholarships in India - SPOCO Alumni Wall showing successful athletes"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                At SPOCO,
              </h2>
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="text-lg leading-relaxed">
                  every student who has walked our halls carries a story of growth, resilience, and achievement. Our alumni are living proof of the strong foundations we build not just in sports, but in character, leadership, and ambition. By supporting SPOCO through <a href="/donate/encourage-a-student" className="seo-link">sports scholarships in India</a>, you join us in shaping the next generation of champions, giving today's students the opportunities that help them grow into confident, driven, and extraordinary individuals. Whether you're an alumnus looking to give back or a sponsor aiming to make a meaningful impact, your contribution fuels dreams, builds potential, and strengthens the legacy of SPOCO. Learn more about our programs at <a href="https://spoco.org/index.php/contacts/" className="seo-link" target="_blank" rel="noopener noreferrer">SPOCO</a>.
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
          </div>
        </div>
      </div>
    </section>
  )
}

