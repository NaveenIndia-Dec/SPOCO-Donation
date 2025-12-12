import Link from 'next/link'
import Image from 'next/image'
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-0">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div title="SPOCO - Sports School Chandargi | Sports Scholarships in India">
              <Image
                src="/SPOCO Main-Logo.png"
                alt="SPOCO - Sports School Chandargi Logo"
                width={150}
                height={60}
                className="h-12 w-auto mb-4"
              />
            </div>
            <p className="text-gray-400 text-sm">
              Sport School Chandargi is a boys residential Sports training School for 6th to 10th (CBSE, KA medium) and PUC-1, 2 for Science, Commerce & Arts.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition">
                  Know Us
                </Link>
              </li>
              <li>
                <Link href="/events" className="text-gray-400 hover:text-white transition">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-400 hover:text-white transition">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/donor-wall" className="text-gray-400 hover:text-white transition">
                  Donor Wall
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="text-gray-400 hover:text-white transition">
                  Contact Us
                </Link>
              </li>
            </ul>
            <div className="mt-6">
              <p className="text-sm text-gray-400 mb-2">
                Naveen India Media and Consulting, Belagavi, has been engaged to prepare and make submissions for fund-raising to companies and individual donors.
              </p>
              <a
                href="#"
                className="text-primary-400 hover:text-primary-300 text-sm underline"
              >
                Click here to download a detailed brochure for all the giving options available.
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Need to talk to us?</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:donate@spoco.org"
                  className="text-gray-400 hover:text-white transition underline"
                >
                  Email: donate@spoco.org
                </a>
              </li>
              <li>
                <a
                  href="tel:+919370374550"
                  className="text-gray-400 hover:text-white transition underline"
                >
                  Phone: +91 9370374550
                </a>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-sm text-gray-400 mb-2">SPOCO Registration:</p>
              <p className="text-xs text-gray-500">
                CSR1 | 12A | 80G | Registration No: DRL:7171:OF1983
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/ChandargiSportsSchool"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                <FiFacebook size={24} />
              </a>
              <a
                href="https://x.com/Chandargischool"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                <FiTwitter size={24} />
              </a>
              <a
                href="https://www.instagram.com/chandargi_sports_school/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                <FiInstagram size={24} />
              </a>
              <a
                href="https://www.youtube.com/@ChandargiSportsSchool"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                <FiYoutube size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} SPOCO - Sports School Chandargi. All rights reserved.</p>
            <div className="flex items-center gap-4 mr-20 md:mr-0">
              <Link href="/privacy-policy" className="hover:text-white transition">
                Privacy Policy
              </Link>
              <span className="text-gray-600">|</span>
              <Link href="/terms-conditions" className="hover:text-white transition">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}








