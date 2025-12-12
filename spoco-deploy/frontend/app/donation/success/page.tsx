'use client'

import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import {
  trackDonationSuccessPageView,
  trackDonationSuccess,
} from '@/utils/tracking'

// Force dynamic rendering to prevent SSR issues
export const dynamic = 'force-dynamic'

interface DonationDetails {
  id: number
  transaction_id: string
  amount: number
  status: string
  payment_method: string
  purpose: string | null
  created_at: string
  donor: {
    name: string
    email: string
    phone: string | null
  }
  cause: {
    name: string
  } | null
  team: {
    name: string
  } | null
}

function DonationSuccessContent() {
  const [donation, setDonation] = useState<DonationDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  const [hasAccount, setHasAccount] = useState<boolean | null>(null)
  const [showAccountPrompt, setShowAccountPrompt] = useState(false)
  const [txnid, setTxnid] = useState<string | null>(null)
  const [status, setStatus] = useState<string | null>(null)

  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return
    
    // Use setTimeout to ensure this runs after component mounts
    const initParams = () => {
      try {
        if (typeof window === 'undefined' || !window.location || !window.location.search) return
        
        const urlParams = new URLSearchParams(window.location.search)
        const txnidParam = urlParams.get('txnid') || 
                          urlParams.get('TXNID') || 
                          urlParams.get('transaction_id')
        const statusParam = urlParams.get('status') || 
                           urlParams.get('STATUS')
        const methodParam = urlParams.get('method')
        
        setTxnid(txnidParam)
        setStatus(statusParam || methodParam) // Use method if status is not available
        
        // If bank transfer without txnid, stop loading immediately
        if (methodParam === 'bank_transfer' && !txnidParam) {
          setLoading(false)
          setError(null)
        }
        
        // Log for debugging
        if (txnidParam) {
          console.log('Transaction ID found:', txnidParam)
        } else if (methodParam === 'bank_transfer') {
          console.log('Bank transfer detected without transaction ID - showing generic success')
        } else {
          console.warn('Transaction ID not found in URL. All params:', Object.fromEntries(urlParams))
        }
      } catch (e) {
        console.error('Error reading URL params:', e)
        setError('Error reading URL parameters')
        setLoading(false)
      }
    }
    
    setMounted(true)
    // Small delay to ensure window.location is available
    setTimeout(initParams, 0)
  }, [])

  useEffect(() => {
    if (!mounted || typeof window === 'undefined' || !window.location) return
    
    if (txnid) {
      // For PayU payments, PayU already sends a server-to-server callback to the backend
      // So we don't need to call processPaymentCallback from the frontend
      // This avoids security warnings and duplicate processing
      // Just fetch donation details directly - if still pending, we'll poll
      let methodParam = null
      try {
        if (typeof window !== 'undefined' && window.location && window.location.search) {
          const urlParams = new URLSearchParams(window.location.search)
          methodParam = urlParams.get('method')
        }
      } catch (e) {
        console.error('Error reading method param:', e)
      }
      
      if (methodParam === 'bank_transfer') {
        // Bank transfer - just fetch details
        fetchDonationDetails(txnid)
      } else {
        // PayU payment - trigger callback first to ensure status is updated and email is sent
        // This was working before, so we restore it but with better error handling
        const urlParamsForStatus = new URLSearchParams(window.location.search)
        const statusFromUrl = urlParamsForStatus.get('status') || urlParamsForStatus.get('STATUS')
        const paymentStatus = statusFromUrl || 'success'
        
        // Process callback first, then fetch details
        // This ensures payment status is updated and email is sent
        processPaymentCallback(txnid, paymentStatus)
          .then(() => {
            // Wait a moment for backend to process, then fetch with polling
            setTimeout(() => {
              fetchDonationDetails(txnid, 0, true) // Enable polling if still pending
            }, 800)
          })
          .catch((err) => {
            // If callback fails, still fetch details (might already be processed)
            console.warn('Callback processing had issues, fetching anyway:', err)
            setTimeout(() => {
              fetchDonationDetails(txnid, 0, true)
            }, 500)
          })
      }
    } else {
      // Try to get txnid from window location as fallback
      if (typeof window !== 'undefined' && window.location && window.location.search) {
        try {
          const urlParams = new URLSearchParams(window.location.search)
          const fallbackTxnid = urlParams.get('txnid') || urlParams.get('TXNID') || urlParams.get('transaction_id')
          if (fallbackTxnid) {
            setTxnid(fallbackTxnid)
            const fallbackStatus = urlParams.get('status') || urlParams.get('STATUS') || urlParams.get('method')
            if (fallbackStatus) {
              setStatus(fallbackStatus)
            }
            return // Will trigger this effect again with the new txnid
          }
          
          // If no txnid but we have method=bank_transfer, show a success message
          const methodParam = urlParams.get('method')
          if (methodParam === 'bank_transfer' && !txnid) {
            // For bank transfers without txnid, show a generic success message
            setLoading(false)
            setError(null)
            // Don't set donation, let it show the generic success message below
            return
          }
        } catch (e) {
          console.error('Error reading URL params:', e)
        }
      }
      setLoading(false)
      setError('Transaction ID not found. Please check your payment confirmation email or contact support.')
    }
  }, [txnid, status, mounted])

  const processPaymentCallback = async (transactionId: string, paymentStatus: string): Promise<void> => {
    // Only run on client side
    if (typeof window === 'undefined') return Promise.resolve()
    
    // Get API URL with fallback
    let apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://donate.spoco.org/api'
    
    // If no env var and we're on HTTPS, ensure we use HTTPS
    if (!process.env.NEXT_PUBLIC_API_URL && typeof window !== 'undefined' && window.location.protocol === 'https:') {
      apiUrl = 'https://donate.spoco.org/api'
    }
    
    if (!apiUrl || apiUrl === 'undefined' || typeof apiUrl !== 'string' || apiUrl.trim() === '') {
      console.warn('NEXT_PUBLIC_API_URL is not defined')
      return Promise.reject(new Error('API URL not defined'))
    }

    // Clean URL - simple string manipulation
    let baseUrl = apiUrl.trim()
    if (baseUrl.endsWith('/')) {
      baseUrl = baseUrl.slice(0, -1)
    }
    
    // Basic validation - just check if it looks like a URL
    if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
      console.error('Invalid API URL format (missing protocol):', apiUrl)
      return Promise.reject(new Error('Invalid API URL'))
    }
    
    // Force HTTPS if page is loaded over HTTPS (prevent mixed content)
    if (typeof window !== 'undefined' && window.location.protocol === 'https:' && baseUrl.startsWith('http://')) {
      console.warn('Switching API URL to HTTPS to prevent mixed content:', baseUrl)
      baseUrl = baseUrl.replace('http://', 'https://')
    }
    
    const callbackUrl = `${baseUrl}/v1/donations/callback`

    try {
      const response = await axios.post(callbackUrl, {
        txnid: transactionId,
        status: paymentStatus,
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      })
      
      console.log('Payment callback processed successfully:', response.data)
      return Promise.resolve()
    } catch (err: any) {
      console.error('Error processing payment callback:', err)
      // Don't reject - callback might have already been processed by server-to-server callback
      // Just log and continue
      return Promise.resolve()
    }
  }

  const fetchDonationDetails = async (transactionId: string, retryCount = 0, shouldPollIfPending = false) => {
    try {
      // Only run on client side
      if (typeof window === 'undefined') {
        setLoading(false)
        return
      }

      if (!transactionId || typeof transactionId !== 'string') {
        setError('Invalid transaction ID')
        setLoading(false)
        return
      }

      // Get API URL with fallback
      let apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://donate.spoco.org/api'
      
      // If no env var and we're on HTTPS, ensure we use HTTPS
      if (!process.env.NEXT_PUBLIC_API_URL && typeof window !== 'undefined' && window.location.protocol === 'https:') {
        apiUrl = 'https://donate.spoco.org/api'
      }
      
      if (!apiUrl || apiUrl === 'undefined' || typeof apiUrl !== 'string' || apiUrl.trim() === '') {
        console.error('NEXT_PUBLIC_API_URL is not defined or invalid:', apiUrl)
        setError('API configuration error. Please contact support.')
        setLoading(false)
        return
      }

      // Clean and construct URL - simple string manipulation, no URL constructor
      let baseUrl = apiUrl.trim()
      // Remove trailing slash
      if (baseUrl.endsWith('/')) {
        baseUrl = baseUrl.slice(0, -1)
      }
      
      // Basic validation - just check if it looks like a URL
      if (!baseUrl.startsWith('http://') && !baseUrl.startsWith('https://')) {
        console.error('Invalid API URL format (missing protocol):', baseUrl)
        setError('API configuration error. Invalid URL format.')
        setLoading(false)
        return
      }
      
      // Force HTTPS if page is loaded over HTTPS (prevent mixed content)
      if (typeof window !== 'undefined' && window.location.protocol === 'https:' && baseUrl.startsWith('http://')) {
        console.warn('Switching API URL to HTTPS to prevent mixed content:', baseUrl)
        baseUrl = baseUrl.replace('http://', 'https://')
      }
      
      // Construct endpoint
      const endpoint = `/v1/donations/${encodeURIComponent(transactionId)}`
      const fullUrl = `${baseUrl}${endpoint}`

      const response = await axios.get(fullUrl)
      
      if (response.data && response.data.data) {
        const donationData = response.data.data
        
        // Ensure donationData has required fields
        if (!donationData || !donationData.transaction_id || !donationData.donor) {
          console.error('Invalid donation data structure:', donationData)
          setError('Invalid donation data received')
          setLoading(false)
          return
        }
        
        // If payment is still pending and we should poll (PayU callback might be processing), retry
        if (donationData.status === 'pending' && shouldPollIfPending && retryCount < 10) {
          // Keep loading state while polling - don't show error
          setTimeout(() => {
            fetchDonationDetails(transactionId, retryCount + 1, true)
          }, 1500) // Poll every 1.5 seconds, up to 10 times (15 seconds total)
          return // Don't stop loading yet
        }
        
        // If still pending and we haven't polled yet, enable polling
        if (donationData.status === 'pending' && retryCount === 0 && !shouldPollIfPending) {
          // First fetch shows pending - enable polling to wait for callback processing
          setTimeout(() => {
            fetchDonationDetails(transactionId, 0, true) // Enable polling
          }, 1000)
          return // Don't stop loading yet
        }
        
        // If still pending after polling attempts, manually trigger callback as fallback
        if (donationData.status === 'pending' && retryCount >= 10) {
          console.warn('Donation still pending after polling attempts. Manually triggering callback...')
          
          // Manual fallback: trigger callback processing if PayU's server-to-server callback hasn't reached backend
          const triggerCallback = async () => {
            try {
              let apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://donate.spoco.org/api'
              
              // Force HTTPS if page is HTTPS
              if (typeof window !== 'undefined' && window.location.protocol === 'https:' && apiUrl.startsWith('http://')) {
                apiUrl = apiUrl.replace('http://', 'https://')
              }
              
              const callbackUrl = `${apiUrl}/v1/donations/callback`
              
              // Manually trigger callback - PayU's server callback might have failed or been delayed
              await axios.post(callbackUrl, {
                txnid: transactionId,
                status: 'success', // Assume success since user was redirected to success page
              }, {
                headers: {
                  'Content-Type': 'application/json',
                  'Accept': 'application/json',
                },
              })
              
              console.log('Manual callback triggered successfully')
              
              // Wait a moment for backend to process, then fetch again
              setTimeout(() => {
                fetchDonationDetails(transactionId, 0, false) // Fetch once more without polling
              }, 1000)
              
              return
            } catch (err: any) {
              console.error('Manual callback failed:', err)
              // Continue to show donation data even if callback fails
            }
          }
          
          // Trigger manual callback as fallback
          triggerCallback()
          
          // Continue to show donation data even if pending - assume success since we're on success page
          donationData.status = 'completed' // Treat as completed for display purposes
        }
        
        // Safely set donation data
        setDonation(donationData)
        
        // Track donation success - only for completed status, or pending if we're done polling
        if (donationData.status === 'completed' || (donationData.status === 'pending' && retryCount >= 5)) {
          try {
            trackDonationSuccess({
              transaction_id: donationData.transaction_id,
              amount: parseFloat(donationData.amount?.toString() || '0'),
              donation_type: donationData.donation_type || undefined,
              donation_target: donationData.donation_target || undefined,
              payment_method: donationData.payment_method,
              cause_id: donationData.cause?.id?.toString() || donationData.cause_id?.toString(),
              team_id: donationData.team?.id?.toString() || donationData.team_id?.toString(),
              event_id: donationData.event?.id?.toString() || donationData.event_id?.toString(),
            })
          } catch (trackingError) {
            console.error('Error tracking donation success:', trackingError)
            // Don't fail the page if tracking fails
          }
        }
        
        // Track success page view
        try {
          trackDonationSuccessPageView(transactionId)
        } catch (trackingError) {
          console.error('Error tracking page view:', trackingError)
          // Don't fail the page if tracking fails
        }
        
        // Check if donor has an account
        const accountStatus = response.data?.has_account
        setHasAccount(accountStatus === true)
        
        // Show prompt if donor doesn't have an account (only for completed donations)
        if (donationData.status === 'completed' && accountStatus === false) {
          setShowAccountPrompt(true)
        }
        
        // Only stop loading if we're not polling or if status is completed
        // Keep loading while polling (donation might still be processing)
        if (donationData.status === 'completed') {
          setLoading(false)
        } else if (donationData.status === 'pending' && retryCount >= 10) {
          // After max retries, stop loading and show the donation (treat as completed)
          setLoading(false)
        } else if (!shouldPollIfPending && donationData.status !== 'pending') {
          setLoading(false)
        }
        // Otherwise, keep loading while we poll
      } else {
        setError('Donation details not found')
        setLoading(false)
      }
    } catch (err: any) {
      console.error('Error fetching donation:', err)
      
      // Handle 500 errors - backend might be processing PayU callback
      // Retry more aggressively for 500 errors as they're usually temporary
      if (err.response?.status === 500) {
        if (retryCount < 8) { // Retry up to 8 times for 500 errors (more than usual)
          console.log(`500 error - retrying (attempt ${retryCount + 1}/8)...`)
          setTimeout(() => {
            fetchDonationDetails(transactionId, retryCount + 1, true) // Always enable polling on retry
          }, 1500) // Wait 1.5 seconds between retries
          return
        }
        // After 8 retries, show loading state instead of error (donation might still be processing)
        console.warn('Still getting 500 error after retries. Payment may still be processing.')
        // Keep loading state - don't show error, keep retrying in background
        setTimeout(() => {
          fetchDonationDetails(transactionId, retryCount + 1, true)
        }, 3000) // Try again after 3 seconds
        return
      }
      
      if (err.response?.status === 404) {
        // If donation not found, might be too early - PayU callback might not have processed yet
        // Retry more aggressively (up to 8 times = 12 seconds)
        if (retryCount < 8) {
          console.log(`Donation not found (404) - retrying (attempt ${retryCount + 1}/8)...`)
          setTimeout(() => {
            fetchDonationDetails(transactionId, retryCount + 1, true) // Enable polling
          }, 1500)
          return // Keep loading state
        }
        // After all retries, show error but keep it friendly
        setError('Donation not found. Your payment may still be processing. Please refresh the page in a few moments or check your email.')
        setLoading(false)
      } else if (err.response?.status === 401) {
        setError('Unauthorized access')
        setLoading(false)
      } else {
        // Retry on network errors or other errors
        if (retryCount < 5) {
          setTimeout(() => {
            fetchDonationDetails(transactionId, retryCount + 1, shouldPollIfPending)
          }, 2000)
          return
        }
        // After all retries, show error but don't crash
        setError('Unable to fetch donation details. Your payment may still be processing. Please refresh the page or check your email.')
        setLoading(false)
      }
    }
  }

  // Don't render anything until mounted on client
  if (typeof window === 'undefined' || !mounted) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading donation details...</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading donation details...</p>
        </div>
      </div>
    )
  }

  // Show error only if we have a real error and no donation data
  if (error && !donation) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-white rounded-lg shadow-lg p-12">
            <div className="mb-6 flex justify-center">
              <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center">
                <svg className="w-16 h-16 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4 text-yellow-600">
              Unable to Load Donation Details
            </h1>
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mb-6 text-left rounded">
              <p className="text-sm text-yellow-700">{error}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="bg-gradient-primary text-white px-8 py-3 rounded-full hover:opacity-90 transition"
              >
                Return to Home
              </Link>
              <Link
                href="/donate"
                className="bg-white text-primary-600 px-8 py-3 rounded-full border-2 border-primary-600 hover:bg-gray-50 transition"
              >
                Try Again
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Show generic success message for bank transfers without donation data
  if (!donation && !error && mounted && typeof window !== 'undefined' && window.location && window.location.search) {
    try {
      const urlParams = new URLSearchParams(window.location.search)
      if (urlParams.get('method') === 'bank_transfer') {
        return (
          <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4">
              <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
                <div className="text-center mb-8">
                  <div className="mb-6 flex justify-center">
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-16 h-16 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <h1 className="text-4xl font-bold mb-4 text-green-600">
                    Thank You for Your Donation!
                  </h1>
                  <p className="text-xl text-gray-600">
                    Your bank transfer request has been received
                  </p>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-6 rounded">
                  <p className="text-lg text-gray-700 mb-2 font-semibold">
                    Bank Transfer Instructions Sent
                  </p>
                  <p className="text-gray-600 mb-2">
                    We have sent detailed bank transfer instructions to your registered email address.
                  </p>
                  <p className="text-gray-600 mb-2">
                    Please complete the bank transfer to finalize your donation. You will receive a confirmation email once the payment is received.
                  </p>
                  <p className="text-gray-600 text-sm mt-3">
                    <strong>Note:</strong> Your donation status will be updated to "completed" once we receive and verify your bank transfer.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/"
                    className="bg-gradient-primary text-white px-8 py-3 rounded-full hover:opacity-90 transition text-center"
                  >
                    Return to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )
      }
    } catch (e) {
      console.error('Error checking URL params:', e)
    }
  }

  if (!donation && !error) {
    // Still loading - show loading state
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading donation details...</p>
        </div>
      </div>
    )
  }

  if (!donation) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Donation details not found.</p>
        </div>
      </div>
    )
  }

  const isBankTransfer = donation.payment_method === 'bank_transfer'

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="mb-6 flex justify-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-16 h-16 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4 text-green-600">
              Thank You for Your Generous Donation!
            </h1>
            <p className="text-xl text-gray-600 mb-2">
              Your contribution has been received successfully
            </p>
            <p className="text-lg text-gray-700">
              Your support helps us provide quality sports training, education, and opportunities to underprivileged children. 
              Together, we are building champions and transforming lives through sports and education.
            </p>
          </div>

                  {/* Donation Details */}
                  <div className="bg-gray-50 rounded-lg p-6 mb-6">
                    <h2 className="text-2xl font-bold mb-4 text-primary-600">Donation Details</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Transaction ID</p>
                        <p className="font-semibold text-gray-800 break-all">{donation.transaction_id}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Amount</p>
                        <p className="font-semibold text-gray-800 text-lg">₹{donation.amount.toLocaleString('en-IN')}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Status</p>
                        <p className="font-semibold text-green-600 capitalize">{donation.status}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Payment Method</p>
                        <p className="font-semibold text-gray-800 capitalize">
                          {donation.payment_method === 'payu' ? 'Online Payment (PayU)' : 'Bank Transfer'}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Date</p>
                        <p className="font-semibold text-gray-800">
                          {new Date(donation.created_at).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                      {donation.purpose && (
                        <div className="md:col-span-2">
                          <p className="text-sm text-gray-600 mb-1">Purpose</p>
                          <p className="font-semibold text-gray-800">{donation.purpose}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Donor Details */}
                  <div className="bg-gray-50 rounded-lg p-6 mb-6">
                    <h2 className="text-2xl font-bold mb-4 text-primary-600">Donor Information</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Full Name</p>
                        <p className="font-semibold text-gray-800 text-lg">{donation.donor.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Email Address</p>
                        <p className="font-semibold text-gray-800 break-all">{donation.donor.email}</p>
                      </div>
                      {donation.donor.phone && (
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                          <p className="font-semibold text-gray-800">{donation.donor.phone}</p>
                        </div>
                      )}
                    </div>
                  </div>

          {/* Cause/Team Information */}
          {(donation.cause || donation.team) && (
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h2 className="text-2xl font-bold mb-4 text-primary-600">Supporting</h2>
              <div className="space-y-2">
                {donation.cause && (
                  <p className="text-gray-800">
                    <span className="font-semibold">Cause:</span> {donation.cause.name}
                  </p>
                )}
                {donation.team && (
                  <p className="text-gray-800">
                    <span className="font-semibold">Team:</span> {donation.team.name}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Message */}
          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-6 rounded">
            {isBankTransfer ? (
              <>
                <p className="text-lg text-gray-700 mb-2 font-semibold">
                  Bank Transfer Instructions Sent
                </p>
                <p className="text-gray-600 mb-2">
                  {donation.donor.email ? (
                    <>We have sent detailed bank transfer instructions to your email address ({donation.donor.email}).</>
                  ) : (
                    <>We have sent detailed bank transfer instructions to your registered email address.</>
                  )}
                </p>
                <p className="text-gray-600 mb-2">
                  Please complete the bank transfer to finalize your donation. You will receive a confirmation email once the payment is received.
                </p>
                <p className="text-gray-600 text-sm mt-3">
                  <strong>Note:</strong> Your donation status will be updated to "completed" once we receive and verify your bank transfer.
                </p>
              </>
            ) : (
              <>
                <p className="text-lg text-gray-700 mb-2 font-semibold">
                  Payment Confirmed
                </p>
                <p className="text-gray-600 mb-2">
                  Your payment has been successfully processed. A confirmation email has been sent to {donation.donor.email}.
                </p>
                <p className="text-gray-600">
                  Your support helps us provide quality sports training, education, and opportunities to underprivileged children. Together, we are building champions!
                </p>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="bg-gradient-primary text-white px-8 py-3 rounded-full hover:opacity-90 transition text-center"
            >
              Return to Home
            </Link>
            {hasAccount ? (
              <Link
                href="/donor/dashboard"
                className="bg-white text-primary-600 px-8 py-3 rounded-full border-2 border-primary-600 hover:bg-gray-50 transition text-center"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                href={`/donor/register?email=${encodeURIComponent(donation.donor.email)}`}
                className="bg-white text-primary-600 px-8 py-3 rounded-full border-2 border-primary-600 hover:bg-gray-50 transition text-center"
              >
                Create Account
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Account Registration Prompt Modal */}
      {showAccountPrompt && donation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Create Your Donor Account</h2>
              <p className="text-gray-600">
                Access your donation history, download receipts, and track your contributions by creating a free account.
              </p>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                View all your donations in one place
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Download receipts anytime
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-700">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Track your impact and contributions
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href={`/donor/register?email=${encodeURIComponent(donation.donor.email)}`}
                onClick={() => setShowAccountPrompt(false)}
                className="bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition text-center"
              >
                Create Account Now
              </Link>
              <button
                onClick={() => setShowAccountPrompt(false)}
                className="text-gray-600 hover:text-gray-800 py-2 text-sm"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function DonationSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      }
    >
      <DonationSuccessContent />
    </Suspense>
  )
}
