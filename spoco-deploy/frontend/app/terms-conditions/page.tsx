'use client'

import Link from 'next/link'

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-primary-600">Terms & Conditions</h1>
          
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 space-y-8">
            <p className="text-gray-600 mb-8">
              <strong>Effective Date:</strong> October 10, 2025
            </p>

            <p className="text-lg text-gray-700">
              Welcome to donate.spoco.org, operated by SPOCO. By accessing or using this Website, you agree to comply with and be bound by the following Terms & Conditions. If you do not agree, please refrain from using the Website.
            </p>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">1. Purpose & Funds Use</h2>
              <p className="text-gray-700">
                This Website facilitates online donations for sports development, rural athletes, and related programs managed by SPOCO. All contributions will be utilized solely for these purposes. We reserve the right to allocate funds based on operational requirements and priorities.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">2. Donations & Refunds</h2>
              <p className="text-gray-700 mb-4">
                When donating, you agree to provide accurate and complete information. All donations are voluntary and non-refundable. Refunds will only be issued in the event of a verified, duplicate, or technical processing error reported to us within seven (7) days of the transaction. Donation receipts will be issued via email.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">3. Privacy Policy</h2>
              <p className="text-gray-700">
                Your use of the Website is also governed by our <Link href="/privacy-policy" className="text-gray-700">Privacy Policy</Link>, which is incorporated into these Terms by this reference. Please review the Privacy Policy to understand our practices regarding your personal data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">4. User Conduct & Intellectual Property (IP)</h2>
              <p className="text-gray-700">
                You agree not to misuse the Website, attempt unauthorized access, or engage in any disruptive activity. All content, trademarks, and materials on the Website are the property of SPOCO. Unauthorized use is prohibited.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">5. Limitation of Liability & Indemnification</h2>
              <p className="text-gray-700">
                SPOCO shall not be liable for any losses resulting from Website use or technical issues beyond our control. You agree to indemnify and hold us harmless from any losses arising from your breach of these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 text-primary-600">6. Modifications</h2>
              <p className="text-gray-700">
                We reserve the right to update or modify these Terms & Conditions at any time. Continued use of the Website after such changes constitutes acceptance of the revised terms.
              </p>
            </section>

            <div className="pt-8 border-t border-gray-200">
              <p className="text-gray-700 mb-4">
                <strong>For queries, contact us at:</strong>
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">
                  <strong>Email:</strong> <a href="mailto:donate@spoco.org" className="text-primary-600 hover:underline">donate@spoco.org</a>
                </p>
                <p className="text-gray-700">
                  <strong>Phone:</strong> <a href="tel:+919370374550" className="text-primary-600 hover:underline">+91 937 037 4550</a>
                </p>
              </div>
            </div>

            <div className="pt-4">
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


