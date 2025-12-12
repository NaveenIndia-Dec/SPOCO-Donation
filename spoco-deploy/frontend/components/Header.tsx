'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FiMenu, FiX } from 'react-icons/fi'
import UrgentCausesBanner from './UrgentCausesBanner'
import { trackDonateButtonClick } from '@/utils/tracking'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [urgentCauses, setUrgentCauses] = useState<any[]>([])

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/causes/urgent`)
      .then(res => res.json())
      .then(data => setUrgentCauses(data))
      .catch(() => {})
  }, [])

  return (
    <>
      <UrgentCausesBanner causes={urgentCauses} />
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link 
              href="/" 
              className="flex items-center"
              title="SPOCO - Sports School Chandargi | Sports Scholarships in India"
            >
              <Image
                src="/SPOCO Main-Logo.png"
                alt="SPOCO - Sports School Chandargi Logo"
                width={150}
                height={60}
                className="h-12 w-auto"
              />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-black hover:text-primary-500 transition font-heading font-bold">
                Home
              </Link>
              <div className="relative group">
                <button className="text-black hover:text-primary-500 transition flex items-center gap-1 font-heading font-bold">
                  About Us
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <Link
                    href="/about"
                    className="block px-4 py-2 text-black hover:bg-primary-50 hover:text-primary-600 rounded-t-lg font-heading font-bold"
                  >
                    Know Us
                  </Link>
                  <Link
                    href="/coaches"
                    className="block px-4 py-2 text-black hover:bg-primary-50 hover:text-primary-600 font-heading font-bold"
                  >
                    Our Coaches
                  </Link>
                  <Link
                    href="/achievements"
                    className="block px-4 py-2 text-black hover:bg-primary-50 hover:text-primary-600 rounded-b-lg font-heading font-bold"
                  >
                    Achievements
                  </Link>
                </div>
              </div>
              <div className="relative group">
                <button className="text-black hover:text-primary-500 transition flex items-center gap-1 font-heading font-bold">
                  Join the Cause
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <Link
                    href="/join-the-cause/individual-donors"
                    className="block px-4 py-2 text-black hover:bg-primary-50 hover:text-primary-600 rounded-t-lg font-heading font-bold"
                  >
                    Individual Donors
                  </Link>
                  <Link
                    href="/join-the-cause/companies-organizations"
                    className="block px-4 py-2 text-black hover:bg-primary-50 hover:text-primary-600 font-heading font-bold"
                  >
                    Companies & Organizations
                  </Link>
                  <Link
                    href="/join-the-cause/higher-commitment-donors"
                    className="block px-4 py-2 text-black hover:bg-primary-50 hover:text-primary-600 rounded-b-lg font-heading font-bold"
                  >
                    Higher Commitment Donors
                  </Link>
                </div>
              </div>
              <Link href="/engage-with-spoco" className="text-black hover:text-primary-500 transition font-heading font-bold">
                Engage with SPOCO
              </Link>
              <Link href="/csr" className="text-black hover:text-primary-500 transition font-heading font-bold">
                CSR
              </Link>
              <Link href="/be-a-volunteer" className="text-black hover:text-primary-500 transition font-heading font-bold">
                Be a Volunteer
              </Link>
              <Link href="/donor-wall" className="text-black hover:text-primary-500 transition font-heading font-bold">
                Donor Wall
              </Link>
              <Link
                href="/donate"
                className="bg-gradient-primary text-white px-6 py-2 rounded-full hover:opacity-90 transition font-heading font-bold"
                onClick={() => trackDonateButtonClick('header')}
              >
                Donate Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-3">
              <Link
                href="/"
                className="block py-2 text-black hover:text-primary-500 font-heading font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <div className="py-2">
                <div className="font-bold mb-2 text-black font-heading">About Us</div>
                <Link
                  href="/about"
                  className="block py-2 pl-4 text-sm text-black hover:text-primary-500 font-heading font-bold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Know Us
                </Link>
                <Link
                  href="/coaches"
                  className="block py-2 pl-4 text-sm text-black hover:text-primary-500 font-heading font-bold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Our Coaches
                </Link>
                <Link
                  href="/achievements"
                  className="block py-2 pl-4 text-sm text-black hover:text-primary-500 font-heading font-bold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Achievements
                </Link>
              </div>
              <div className="py-2">
                <div className="font-bold mb-2 text-black font-heading">Join the Cause</div>
                <Link
                  href="/join-the-cause/individual-donors"
                  className="block py-2 pl-4 text-sm text-black hover:text-primary-500 font-heading font-bold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Individual Donors
                </Link>
                <Link
                  href="/join-the-cause/companies-organizations"
                  className="block py-2 pl-4 text-sm text-black hover:text-primary-500 font-heading font-bold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Companies & Organizations
                </Link>
                <Link
                  href="/join-the-cause/higher-commitment-donors"
                  className="block py-2 pl-4 text-sm text-black hover:text-primary-500 font-heading font-bold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Higher Commitment Donors
                </Link>
              </div>
              <Link
                href="/engage-with-spoco"
                className="block py-2 text-black hover:text-primary-500 font-heading font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                Engage with SPOCO
              </Link>
              <Link
                href="/csr"
                className="block py-2 text-black hover:text-primary-500 font-heading font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                CSR
              </Link>
              <Link
                href="/be-a-volunteer"
                className="block py-2 text-black hover:text-primary-500 font-heading font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                Be a Volunteer
              </Link>
              <Link
                href="/donor-wall"
                className="block py-2 text-black hover:text-primary-500 font-heading font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                Donor Wall
              </Link>
              <Link
                href="/donate"
                className="block bg-gradient-primary text-white px-6 py-2 rounded-full text-center mt-4 font-heading font-bold"
                onClick={() => {
                  setIsMenuOpen(false)
                  trackDonateButtonClick('mobile_menu')
                }}
              >
                Donate Now
              </Link>
            </div>
          )}
        </nav>
      </header>
    </>
  )
}



