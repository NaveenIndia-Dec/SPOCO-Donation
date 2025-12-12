'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function PropelAnAthletePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6 transition"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>

          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <div className="text-center mb-12">
              <div className="h-64 relative mb-8">
                <Image
                  src={encodeURI('/Donation Types/Media/Propel-an-athelete-icon.png')}
                  alt="Propel an Athlete"
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Change One Life, Inspire Many More</h1>
              <p className="text-xl text-gray-700">
                Behind every child who dares to dream, there is someone who believes in them. At SPOCO Sports Academy, we witness young talents with incredible potential children who have the fire to excel in both sports and education.
              </p>
            </div>

            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-lg text-gray-700 mb-6">
                But too often, these dreams are held back by financial limitations, lack of resources, and limited opportunities. When a child cannot afford training, nutrition, or educational support, their journey ends before it even begins. Yet, with just a little push, these children can grow into confident athletes, disciplined students, and future leaders.
              </p>

              <p className="text-lg font-semibold text-primary-600 mb-8">
                By choosing to contribute for a child&apos;s future, you are not only helping one child you are planting seeds of hope for families, communities, and the nation.
              </p>

              <h2 className="text-3xl font-bold mb-6 text-primary-600">Your support provides:</h2>
              <ul className="space-y-3 text-gray-700 mb-8">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Quality sports training with expert coaches</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Educational resources to strengthen learning</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Sports equipment and safe facilities to build confidence</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Nutritional support for healthy growth</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Mentorship and guidance to shape character</span>
                </li>
              </ul>

              <p className="text-lg font-semibold text-primary-600 mb-8">
                Every rupee you give is not charity it&apos;s an investment in human potential.
              </p>

              <h2 className="text-3xl font-bold mb-6 text-primary-600">Tax Benefits for Your Contribution</h2>
              <p className="text-lg text-gray-700 mb-8">
                At SPOCO, your generosity also comes with financial advantages. As a registered organization, your contributions are eligible for 80G and 12A tax exemptions. This means that by supporting a child, you not only build their future but also enjoy income tax benefits—a true win–win for donors.
              </p>

              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="text-2xl font-bold mb-4 text-primary-600">Estimated cost of sports kits per athlete</h3>
                <div className="space-y-4 text-gray-700">
                  <div>
                    <h4 className="font-semibold mb-2">Hockey Kit</h4>
                    <ul className="list-disc list-inside ml-4 space-y-1">
                      <li>Hockey stick (₹3,000–₹5,000)</li>
                      <li>Shoes & shin guards (₹2,000–₹3,000)</li>
                      <li>Jersey & shorts (₹1,500)</li>
                      <li>Protective gear (₹2,000)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Cycling Kit</h4>
                    <ul className="list-disc list-inside ml-4 space-y-1">
                      <li>Cycle (entry-level racing bike ₹15,000–₹30,000)</li>
                      <li>Helmet & gloves (₹3,000–₹5,000)</li>
                      <li>Jersey & shorts (₹2,000)</li>
                      <li>Shoes & accessories (₹2,000–₹3,000)</li>
                    </ul>
                  </div>
                  <p className="text-sm text-gray-600 mt-4">
                    (Additional kits available for Wrestling, Athletics, Sepak Takraw, Volleyball, Badminton, Basketball, Swimming, and Mallakhamb)
                  </p>
                </div>
              </div>

              <div className="text-center mt-12">
                <Link
                  href="/contact-us"
                  className="bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg inline-block"
                >
                  Donate Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


