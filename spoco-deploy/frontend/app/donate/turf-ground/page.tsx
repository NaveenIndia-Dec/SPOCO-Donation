'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function TurfGroundPage() {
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
                  src={encodeURI('/Donation Types/Media/Turf-Ground-At-school-icon.png')}
                  alt="Turf Ground"
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Where Passion Meets Performance</h1>
              <p className="text-xl text-gray-700">
                At SPOCO School, we believe that champions are built on the ground where they practice every single day. Our upcoming Turf Ground is designed to provide students with a world-class sports surface that inspires excellence, encourages hard work, and nurtures a winning spirit.
              </p>
            </div>

            <div className="prose prose-lg max-w-none mb-12">
              <h2 className="text-3xl font-bold mb-6 text-primary-600">Why Turf Ground?</h2>
              <ul className="space-y-3 text-gray-700 mb-8">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Professional-Grade Surface</strong> – Offers students the same quality playing conditions as national and international athletes.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>All-Weather Play</strong> – A durable surface that allows uninterrupted training, rain or shine.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Skill Enhancement</strong> – Sharpens performance in football, cricket, hockey, and multiple outdoor sports.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Injury Prevention</strong> – Provides better grip and cushioning to reduce injuries, keeping athletes safe.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Fresh Energy Every Day</strong> – A vibrant turf ground that motivates students to step out, train harder, and perform better.</span>
                </li>
              </ul>

              <h2 className="text-3xl font-bold mb-6 text-primary-600">Requirements Budget</h2>
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <ul className="space-y-3 text-gray-700">
                  <li className="flex justify-between">
                    <span>Ground leveling & base</span>
                    <span className="font-semibold">₹25,00,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Synthetic turf installation</span>
                    <span className="font-semibold">₹50,00,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Drainage system</span>
                    <span className="font-semibold">₹10,00,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Fencing & boundary wall</span>
                    <span className="font-semibold">₹15,00,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Flood lights</span>
                    <span className="font-semibold">₹12,00,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Seating (basic stands)</span>
                    <span className="font-semibold">₹5,00,000</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Maintenance equipment</span>
                    <span className="font-semibold">₹3,00,000</span>
                  </li>
                  <li className="flex justify-between text-xl font-bold pt-4 border-t">
                    <span>Total</span>
                    <span className="text-primary-600">₹1,20,00,000</span>
                  </li>
                </ul>
              </div>

              <p className="text-lg text-gray-700 mb-8">
                Be part of this journey. Help SPOCO School lay the Turf Ground where passion meets performance and hard work turns into victory.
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


