'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function MultiPurposeStadiumPage() {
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
                  src={encodeURI('/Donation Types/Media/Multipurpose-stadium-icon.png')}
                  alt="Multi Purpose Stadium"
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Building the Future of Sports & Education</h1>
              <p className="text-xl text-gray-700">
                At SPOCO School, we believe that world-class infrastructure is the foundation of athletic and academic success. Our vision for a Multipurpose Stadium is to create a space where students can train, compete, and grow into confident individuals ready to represent their school, state, and nation.
              </p>
            </div>

            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-lg text-gray-700 mb-6">
                The stadium will not only be a hub for sports but also a center for community engagement, hosting tournaments, cultural programs, and large-scale events that inspire students and unite people.
              </p>

              <h2 className="text-3xl font-bold mb-6 text-primary-600">Why a Multipurpose Stadium is Essential?</h2>
              <ul className="space-y-3 text-gray-700 mb-8">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Comprehensive Sports Training</strong> – A single venue for athletics, football, basketball, volleyball, and other sports.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Talent Development</strong> – Provides students with the right environment to sharpen skills and showcase potential.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Community Involvement</strong> – A shared space that brings together students, parents, and local supporters.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>National-Level Exposure</strong> – The facility can host inter-school, state, and national tournaments.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Holistic Growth</strong> – Encourages teamwork, discipline, and leadership qualities among students.</span>
                </li>
              </ul>

              <h2 className="text-3xl font-bold mb-6 text-primary-600">Planned Facilities in the Multipurpose Stadium</h2>
              <ul className="space-y-2 text-gray-700 mb-8">
                <li>• 400m athletics track</li>
                <li>• Football and cricket grounds</li>
                <li>• Indoor courts for basketball, badminton, and volleyball</li>
                <li>• Dedicated training zones for fitness and strength conditioning</li>
                <li>• Seating arrangements for spectators</li>
                <li>• Lighting and sound system for evening events</li>
                <li>• Locker rooms, restrooms, and first-aid facilities</li>
              </ul>

              <h2 className="text-3xl font-bold mb-6 text-primary-600">Requirements Budget</h2>
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex justify-between">
                    <span>Ground preparation & leveling</span>
                    <span className="font-semibold">₹30,00,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Spectator stands</span>
                    <span className="font-semibold">₹75,00,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Roof & shade structure</span>
                    <span className="font-semibold">₹25,00,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Synthetic/PU flooring</span>
                    <span className="font-semibold">₹40,00,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Lighting & sound system</span>
                    <span className="font-semibold">₹25,00,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Changing rooms & washrooms</span>
                    <span className="font-semibold">₹20,00,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Storage & safety facilities</span>
                    <span className="font-semibold">₹15,00,000</span>
                  </li>
                  <li className="flex justify-between text-xl font-bold pt-4 border-t">
                    <span>Total</span>
                    <span className="text-primary-600">₹2,50,00,000</span>
                  </li>
                </ul>
              </div>

              <p className="text-lg text-gray-700 mb-8">
                Join us in building the Multipurpose Stadium at SPOCO School. Your contribution will shape the future of sports, education, and community development.
              </p>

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


