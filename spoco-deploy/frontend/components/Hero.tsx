import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative bg-gradient-beige py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Text Content */}
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-6xl font-bold text-primary-600 mb-2">
                Sports Scholarships in India
              </h1>
              <p className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                Every Pillar We Raise, Lifts a Player's Dream
              </p>
              <p className="text-lg md:text-xl text-gray-700 mb-8">
                Support SPOCO Sports School Chandargi and help transform lives through sports scholarships in India. Since 1984, we have been providing <a href="https://spoco.org/" className="seo-link" target="_blank" rel="noopener noreferrer">sports scholarships in India</a> to rural athletes, offering quality education and professional sports training. Your contribution helps provide training, stadium facilities, equipment, and sponsorships to build champions through education & sports.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  href="/donate"
                  className="bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
                >
                  Donate Now
                </Link>
                <Link
                  href="/gallery"
                  className="bg-white text-primary-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition border-2 border-primary-600"
                >
                  View Gallery
                </Link>
              </div>
            </div>
            
            {/* Image */}
            <div className="relative w-full h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/Home Page/Media/Every-Pillar-We-Raise-Lifts-a-Players-Dream.jpg"
                alt="Sports scholarships in India - Every Pillar We Raise, Lifts a Player's Dream"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}



