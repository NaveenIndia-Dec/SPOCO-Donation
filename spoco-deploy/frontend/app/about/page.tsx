'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Mobile Optimized */}
      <div className="relative w-full h-[40vh] min-h-[300px] sm:h-[45vh] sm:min-h-[350px] md:h-[55vh] md:min-h-[450px] lg:h-[65vh] lg:min-h-[550px] xl:h-[70vh] xl:min-h-[600px] bg-gray-900">
        <Image
          src={encodeURI('/About Us/Media/Spoco-About-Us-Image.png')}
          alt="SPOCO About Us"
          fill
          className="object-contain sm:object-cover object-center"
          priority
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 md:bg-opacity-50 flex items-center justify-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white text-center px-4 leading-tight">
            About SPOCO
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Main Content - Full Width */}
        <div className="max-w-none w-full">
          {/* Together We Can Make A Difference */}
          <section className="mb-16">
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 mb-12">
              <h2 className="text-4xl font-bold mb-6 text-primary-600">Together We Can Make A Difference</h2>
              <p className="text-2xl font-semibold text-primary-600 mb-4">
                Every Child Deserves The Chance To Learn.
              </p>
              <p className="text-xl text-gray-700 mb-8">
                Turning dreams into champions, one child at a time
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 bg-primary-50 rounded-lg">
                  <h3 className="text-xl font-semibold text-primary-600 mb-2">Education that empowers</h3>
                </div>
                <div className="text-center p-4 bg-primary-50 rounded-lg">
                  <h3 className="text-xl font-semibold text-primary-600 mb-2">Sports training that inspires</h3>
                </div>
                <div className="text-center p-4 bg-primary-50 rounded-lg">
                  <h3 className="text-xl font-semibold text-primary-600 mb-2">Nutrition, mentorship & care that transforms lives</h3>
                </div>
              </div>
            </div>
          </section>

          {/* Our Story */}
          <section className="mb-16">
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              <h2 className="text-4xl font-bold mb-8 text-primary-600">Our Story</h2>
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="text-lg mb-6">
                  At SPOCO Sports Residential School, Belagavi, every child&apos;s dream matters. What
                  began as the vision of Mr. S.M. Kaluti inspired by his visit to Japan&apos;s EXPO-1970
                  and moved by India&apos;s struggle at the 1982 Asian Games has today grown into a beacon
                  of hope for young talent.
                </p>
                <p className="text-lg mb-8">
                  Founded in 1984, SPOCO became the first co-operative sector sports school in India,
                  blending academics with professional sports training. For decades, we have been
                  shaping students into scholars, athletes, and leaders giving them the power to break
                  barriers and chase their dreams.
                </p>
              </div>
            </div>
          </section>

          {/* Why We Exist */}
          <section className="mb-16">
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              <h2 className="text-4xl font-bold mb-8 text-primary-600">Why We Exist?</h2>
              <p className="text-lg text-gray-700 mb-8">
                Many of our children come from families who cannot afford quality education or sports
                facilities. Without us, their talent would remain hidden. With us, they get the
                tools, training, and care to shine on the state, national, and global stage.
              </p>
            </div>
          </section>

          {/* Why We Need You */}
          <section className="mb-16">
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              <h2 className="text-4xl font-bold mb-8 text-primary-600">Why We Need You</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <p className="text-lg font-semibold text-gray-800">Scholarships for underprivileged children</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <p className="text-lg font-semibold text-gray-800">Modern sports equipment & facilities</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <p className="text-lg font-semibold text-gray-800">Nutritious meals and safe hostels</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <p className="text-lg font-semibold text-gray-800">Opportunities to compete and win with pride</p>
                </div>
              </div>
            </div>
          </section>

          {/* A Win-Win for You and the Children */}
          <section className="mb-16">
            <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-lg mb-8">
              <Image
                src={encodeURI('/About Us/Media/A Win-Win for You and the Children.jpg')}
                alt="A Win-Win for You and the Children"
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              <h2 className="text-4xl font-bold mb-8 text-primary-600">A Win-Win for You and the Children</h2>
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="text-lg mb-6">
                  When you donate to SPOCO, you&apos;re not only empowering underprivileged children to
                  chase their dreams you also enjoy the benefit of tax deductions under Section 80G
                  of the Income Tax Act (India).
                </p>
                <p className="text-lg mb-8">
                  That means your contribution works twice: It transforms lives. It reduces your tax
                  burden. It&apos;s a true win-win a brighter future for the children, and financial savings
                  for you.
                </p>
              </div>
            </div>
          </section>

          {/* Together, We Build Champions */}
          <section className="mb-16">
            <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-lg mb-8">
              <Image
                src={encodeURI('/About Us/Media/Together, We Build Champions.jpg')}
                alt="Together, We Build Champions"
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
              <h2 className="text-4xl font-bold mb-8 text-primary-600">Together, We Build Champions</h2>
              <div className="prose prose-lg max-w-none text-gray-700">
                <p className="text-lg mb-6">
                  When you support SPOCO, you&apos;re not just donating you&apos;re investing in dreams,
                  dignity, and a stronger India.
                </p>
                <p className="text-2xl font-semibold text-primary-600 mb-4">
                  Be the reason a child wins not just in sports, but in life.
                </p>
                <p className="text-2xl font-semibold text-primary-600 mb-8">
                  Support a Child. Save on Tax. Win Together.
                </p>
                <div className="text-center mt-12">
                  <Link
                    href="/causes"
                    className="bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg inline-block"
                  >
                    Donate Now
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
