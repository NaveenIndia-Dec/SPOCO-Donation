'use client'

import { useState, useRef } from 'react'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import GoogleReCaptcha, { GoogleReCaptchaRef } from '@/components/GoogleReCaptcha'

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null)
  const recaptchaRef = useRef<GoogleReCaptchaRef>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate reCAPTCHA
    const token = recaptchaRef.current?.getValue()
    if (!token) {
      alert('Please complete the reCAPTCHA verification')
      return
    }

    setLoading(true)
    setSuccess(false)

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          recaptcha_token: token,
        }),
      })

      if (response.ok) {
        setSuccess(true)
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
        })
        setRecaptchaToken(null)
        recaptchaRef.current?.reset()
      }
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-4 text-primary-600">Have Question? Drop A Line</h1>
          <p className="text-center text-gray-600 mb-12">
            We&apos;re here to help! Get in touch with us for any inquiries.
          </p>

          {/* Form and Contact Information Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-semibold mb-6">Enquire Now</h2>
              
              {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-6">
                  Thank you for your message! We&apos;ll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone No. <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white"
                    placeholder="+91 9876543210"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white"
                    placeholder="Subject of your inquiry"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white"
                    placeholder="Your message..."
                  />
                </div>

                <GoogleReCaptcha
                  ref={recaptchaRef}
                  onChange={(token) => setRecaptchaToken(token)}
                  onExpired={() => {
                    setRecaptchaToken(null)
                    recaptchaRef.current?.reset()
                  }}
                  onError={() => {
                    setRecaptchaToken(null)
                    alert('reCAPTCHA error. Please try again.')
                  }}
                />

                <button
                  type="submit"
                  disabled={loading || !recaptchaToken}
                  className="w-full bg-gradient-primary text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Submit'}
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <FiMail className="text-primary-600 mt-1 mr-4 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold mb-1 text-gray-800">Email</h3>
                    <a
                      href="mailto:donate@spoco.org"
                      className="text-gray-600 hover:text-primary-600 transition"
                    >
                      donate@spoco.org
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <FiPhone className="text-primary-600 mt-1 mr-4 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold mb-1 text-gray-800">Phone</h3>
                    <a
                      href="tel:+919370374550"
                      className="text-gray-600 hover:text-primary-600 transition"
                    >
                      +91 9370374550
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <FiMapPin className="text-primary-600 mt-1 mr-4 flex-shrink-0" size={24} />
                  <div>
                    <h3 className="font-semibold mb-1 text-gray-800">Address</h3>
                    <p className="text-gray-600">
                      S. M. Kaluti Composite Sports Residential High School<br />
                      ( Kannada medium &amp; CBSC)<br />
                      PU Arts, Commerce and Science College,<br />
                      Chandargi-591114. Tq. Ramdurg,<br />
                      Dist: Belagavi (Karnataka)
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <p className="text-sm text-gray-400 mb-2">SPOCO Registration:</p>
                <p className="text-xs text-gray-500">
                  CSR1 | 12A | 80G | Registration No: DRL:7171:OF1983
                </p>
              </div>
            </div>
          </div>

          {/* Google Maps - Full Width Below */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-2xl font-semibold mb-6 text-center">Location</h3>
            <div className="rounded-lg h-96 overflow-hidden border border-gray-300">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.1234567890!2d74.7890123!3d16.0123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc0e8c8b9a1a1a1%3A0x1234567890abcdef!2sS.+M.+Kaluti+Composite+Sports+Residential+High+School%2C+Chandargi-591114%2C+Ramdurg%2C+Karnataka!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SPOCO School Location"
              />
            </div>
            <p className="text-sm text-gray-600 mt-4 text-center">
              S. M. Kaluti Composite Sports Residential High School (Kannada medium &amp; CBSE) and
              PU ARTS, COMMERCE and SCIENCE college, Chandargi-591114. Tq. Ramdurg, Dist: Belagavi (Karnataka)
            </p>
            <div className="mt-4 text-center">
              <a
                href="https://www.google.com/maps/search/?api=1&query=S.+M.+Kaluti+Composite+Sports+Residential+High+School+Chandargi-591114+Ramdurg+Belagavi+Karnataka"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700 text-sm underline"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
