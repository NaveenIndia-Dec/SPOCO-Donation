'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function EncourageAStudentPage() {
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
                  src={encodeURI('/Donation Types/Media/Encourage-icon.png')}
                  alt="Encourage a Student"
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Build a Future with Education</h1>
              <p className="text-xl text-gray-700">
                At SPOCO School, we believe that education is the strongest foundation for a brighter tomorrow. Every student who walks into our classrooms carries a dream to achieve something meaningful, to make a difference, and to contribute positively to society.
              </p>
            </div>

            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-lg text-gray-700 mb-6">
                But to turn these dreams into reality, our students need the right resources: school fees, study materials, and academic support. Sometimes, financial constraints make it harder for a child to continue their journey. This is where you can step in as a partner in their success.
              </p>

              <h2 className="text-3xl font-bold mb-6 text-primary-600">What a Child Needs for One Year of Education?</h2>
              <ul className="space-y-3 text-gray-700 mb-8">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>School Books & Reference Guides</strong> – to keep pace with academics</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Notebooks & Stationery</strong> – to learn, practice, and express knowledge</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>School Uniforms & Shoes</strong> – to build identity, discipline, and confidence</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>School Fees</strong> – to ensure uninterrupted access to quality education</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Learning Resources & Activities</strong> – to support holistic growth and aspirations</span>
                </li>
              </ul>

              <p className="text-lg text-gray-700 mb-4">
                Together, these form the complete academic expense of a child for a year.
              </p>

              <h2 className="text-3xl font-bold mb-6 text-primary-600">Why Your Support is Powerful?</h2>
              <ul className="space-y-3 text-gray-700 mb-8">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Sponsor School Fees</strong> – By supporting a student&apos;s education, you are giving them continuity, confidence, and the opportunity to focus on learning, not limitations.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Provide Study Materials</strong> – Textbooks, notebooks, and learning resources are the tools that transform curiosity into achievement.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Fuel Aspirations</strong> – Your contribution doesn&apos;t stop at fees or books it fuels ambition, discipline, and hope for a successful future.</span>
                </li>
              </ul>

              <div className="bg-primary-50 rounded-lg p-6 mb-8">
                <h3 className="text-2xl font-bold mb-4 text-primary-600">You&apos;re Not Donating, You&apos;re Investing</h3>
                <p className="text-lg text-gray-700 mb-4">
                  Every rupee you contribute is an investment in a child&apos;s potential. When a student continues their education because of your support, you are not just helping them, you are shaping the future of families, communities, and our nation.
                </p>
                <p className="text-lg font-semibold text-primary-600">
                  Encouraging a student today will be a part of their success story.
                </p>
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


