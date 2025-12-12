'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'

interface DonorWallItem {
  id: number
  donor_name: string
  amount: number
  cause: string | null
  team: string | null
  purpose: string | null
  date: string
}

export default function DonorWallPage() {
  const [donations, setDonations] = useState<DonorWallItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDonations = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://donate.spoco.org/api'
        const url = `${apiUrl}/v1/donor-wall`
        
        const response = await axios.get(url, {
          timeout: 10000,
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
        })
        
        // Handle successful response - empty array is valid
        if (response.data) {
          if (Array.isArray(response.data)) {
            setDonations(response.data)
            setError(null)
          } else {
            console.error('Invalid response format:', response.data)
            setError(null) // Don't show error, just show empty state
            setDonations([])
          }
        } else {
          setDonations([])
          setError(null)
        }
      } catch (err: any) {
        console.error('Error fetching donor wall:', err)
        
        // Don't show error if it's a connection issue - just show empty state with helpful message
        if (err.code === 'ECONNREFUSED' || err.message?.includes('Network Error')) {
          setError(null)
          setDonations([]) // Show empty state instead of error
        } else if (err.response?.status === 404) {
          // API endpoint not found - likely routing issue
          setError(null)
          setDonations([])
        } else if (err.response?.status >= 500) {
          setError('Server error. Please try again later.')
          setDonations([])
        } else {
          // For other errors, show empty state with no error
          setError(null)
          setDonations([])
        }
      } finally {
        setLoading(false)
      }
    }

    fetchDonations()
  }, [])

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold text-center mb-12 text-primary-600">
              Donor Wall
            </h1>
            <div className="text-center py-20">
              <p className="text-gray-600 text-lg">Loading donors...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary-600">
              Donor Wall
            </h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              We are grateful to all our generous donors who are making a difference
              in the lives of our students. Your support helps us build champions.
            </p>
          </div>

          {/* Show error only for server errors */}
          {error && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8 rounded">
              <p className="text-yellow-800">{error}</p>
            </div>
          )}

          {/* Show message when no donors */}
          {donations.length === 0 && !loading && (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
              <div className="max-w-2xl mx-auto">
                <svg
                  className="mx-auto h-24 w-24 text-gray-400 mb-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  Be the First to Make a Difference!
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  Our donor wall is waiting to celebrate generous supporters like you.
                  Your contribution helps us build champions and create opportunities
                  for our students.
                </p>
                <p className="text-gray-500 mb-8">
                  When donations are made, they will appear here to honor and recognize
                  our generous community of supporters.
                </p>
                <a
                  href="/donate"
                  className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition"
                >
                  Make a Donation
                </a>
              </div>
            </div>
          )}

          {/* Show donors when available */}
          {donations.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {donations.map((donation) => (
                <div
                  key={donation.id}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
                >
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {donation.donor_name}
                    </h3>
                    <p className="text-2xl font-semibold text-primary-600 mb-3">
                      {formatAmount(donation.amount)}
                    </p>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600">
                    {donation.cause && (
                      <p>
                        <span className="font-semibold">Cause:</span> {donation.cause}
                      </p>
                    )}
                    {donation.team && (
                      <p>
                        <span className="font-semibold">Team:</span> {donation.team}
                      </p>
                    )}
                    {donation.purpose && (
                      <p>
                        <span className="font-semibold">Purpose:</span> {donation.purpose}
                      </p>
                    )}
                    <p className="text-gray-500 text-xs mt-4">
                      {formatDate(donation.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
