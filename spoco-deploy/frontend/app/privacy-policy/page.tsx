'use client'

import Link from 'next/link'

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-primary-600">Privacy Policy</h1>
          
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 space-y-8">
            <p className="text-gray-600 mb-8">
              <strong>Effective Date:</strong> October 10, 2025
            </p>

            <p className="text-lg text-gray-700">
              At donate.spoco.org, operated by SPOCO, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you use our Website.
            </p>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">1. Information We Collect</h2>
              <p className="text-gray-700 mb-4">
                We may collect personal details such as your name, email address, phone number, and payment information when you make a donation or contact us. We may also collect non-personal information, including browser type, device data, and IP address for analytics and security purposes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">2. Use of Information</h2>
              <p className="text-gray-700 mb-2">Your information is used to:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                <li>Process and acknowledge donations.</li>
                <li>Send receipts, updates, and communication about our programs.</li>
                <li>Improve our Website, donor experience, and transparency.</li>
                <li>Comply with legal or regulatory obligations.</li>
              </ul>
              <p className="text-gray-700 mt-4">
                We do not sell, rent, or trade your personal information to any third party.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">3. Data Security</h2>
              <p className="text-gray-700">
                We employ reasonable administrative and technical safeguards to protect your data from unauthorized access, alteration, or misuse. However, no online platform is entirely secure, and we cannot guarantee absolute data security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">4. Third-Party Services</h2>
              <p className="text-gray-700">
                Payments are processed through secure third-party gateways. These services may collect additional information governed by their own privacy policies. We encourage users to review those policies before completing a transaction.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">5. Cookies</h2>
              <p className="text-gray-700">
                Our Website may use cookies to enhance user experience and track site performance. You can choose to disable cookies through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">6. Your Rights</h2>
              <p className="text-gray-700 mb-4">
                You may request to access, correct, or delete your personal information by contacting us at:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">
                  <strong>Email:</strong> <a href="mailto:donate@spoco.org" className="text-primary-600 hover:underline">donate@spoco.org</a>
                </p>
                <p className="text-gray-700">
                  <strong>Phone:</strong> <a href="tel:+919370374550" className="text-primary-600 hover:underline">9370374550</a>
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">7. Updates to This Policy</h2>
              <p className="text-gray-700">
                We may update this Privacy Policy periodically. Continued use of our Website after updates indicates your acceptance of the revised terms.
              </p>
            </section>

            <div className="pt-8 border-t border-gray-200">
              <Link 
                href="/" 
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


