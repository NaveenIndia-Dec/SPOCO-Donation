'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function SponsorAnEventPage() {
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
                  src={encodeURI('/Donation Types/Media/Sponser-an-event-icon.png')}
                  alt="Sponsor an Event"
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Why Sports Events Matter</h1>
              <p className="text-xl text-gray-700">
                Sports events are more than competitions. They are celebrations of talent, passion, and determination. Every time a young athlete steps into the arena, it&apos;s not just a game, it&apos;s the realization of a dream, a chance to prove their potential, and an opportunity to rise above challenges.
              </p>
            </div>

            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-lg text-gray-700 mb-6">
                At SPOCO Sports Academy, our events bring together children from different backgrounds, giving them a platform to showcase their skills in front of coaches, scouts, and audiences; gain exposure to competitive environments; build confidence and discipline through fair play; and experience the thrill of competing on a larger stage.
              </p>

              <p className="text-lg text-gray-700 mb-8">
                But behind every successful sports event is a sponsor who believes in the cause. Without strong support, talent may never find its spotlight. When you choose to sponsor a sports event, you are not just funding logistics, you are creating unforgettable memories, life-changing experiences, and opportunities for the champions of tomorrow.
              </p>

              <h2 className="text-3xl font-bold mb-6 text-primary-600">Why Sponsor a Sports Event with SPOCO?</h2>

              <h3 className="text-2xl font-bold mb-4 text-primary-600">You Create Opportunities for Young Athletes</h3>
              <p className="text-lg text-gray-700 mb-4">Your sponsorship directly contributes to:</p>
              <ul className="space-y-3 text-gray-700 mb-8">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Professional setups – world-class arenas, equipment, and infrastructure</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Safe facilities – ensuring every child competes in a secure environment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Wider audiences – from local supporters to media coverage, giving players visibility</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Smooth execution – so athletes can focus on performance, not limitations</span>
                </li>
              </ul>

              <h3 className="text-2xl font-bold mb-4 text-primary-600">You Gain Brand Visibility and Recognition</h3>
              <p className="text-lg text-gray-700 mb-4">
                Sponsoring a sports event is not just philanthropy it&apos;s also strategic brand building. As a sponsor, your brand enjoys:
              </p>
              <ul className="space-y-3 text-gray-700 mb-8">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>High visibility at the event through banners, promotions, and announcements</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Goodwill and positive PR by being associated with youth development</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Long-term recognition as a brand that invests in the future of sports</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span>Opportunities for media coverage and digital presence</span>
                </li>
              </ul>

              <h3 className="text-2xl font-bold mb-4 text-primary-600">You Benefit from Tax Deductions</h3>
              <p className="text-lg text-gray-700 mb-8">
                Supporting sports through event sponsorship is not just impactful it&apos;s also financially rewarding. At SPOCO, contributions qualify for 80G and 12A tax exemptions. This means your sponsorship is also an investment with income tax benefits, making it a win–win opportunity for your organization.
              </p>

              <div className="text-center mt-12">
                <Link
                  href="/events"
                  className="bg-white text-primary-600 border-2 border-primary-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-50 transition shadow-lg inline-block mr-4"
                >
                  Explore our Events
                </Link>
                <Link
                  href="/contact-us"
                  className="bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg inline-block"
                >
                  Get Our Newsletter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


