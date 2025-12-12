'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import DonationForm from '@/components/DonationForm'

function DonatePageContent() {
  const searchParams = useSearchParams()
  const teamSlug = searchParams.get('team')
  const donationType = searchParams.get('donation_type') as
    | 'individual'
    | 'company'
    | 'csr'
    | null
  const donationTarget = searchParams.get('donation_target') as
    | 'team'
    | 'event'
    | 'student'
    | null
  const eventSlug = searchParams.get('event_slug')

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-4 text-primary-600">Make a Donation</h1>
          <p className="text-center text-gray-600 mb-12">
            Your contribution helps transform lives through sports and education
          </p>
          <DonationForm
            defaultTeamSlug={teamSlug || undefined}
            defaultDonationType={donationType || undefined}
            defaultDonationTarget={donationTarget || undefined}
            defaultEventSlug={eventSlug || undefined}
          />
        </div>
      </div>
    </div>
  )
}

export default function DonatePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-4 text-primary-600">Make a Donation</h1>
            <p className="text-center text-gray-600 mb-12">
              Your contribution helps transform lives through sports and education
            </p>
            <div className="text-center">Loading...</div>
          </div>
        </div>
      </div>
    }>
      <DonatePageContent />
    </Suspense>
  )
}
