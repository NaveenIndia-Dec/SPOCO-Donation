'use client'

import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  trackDonationFailurePageView,
  trackDonationFailure,
} from '@/utils/tracking'

export const dynamic = 'force-dynamic'

interface FailureDetails {
  transaction_id: string | null
  error_message: string | null
  retry_count: number
}

function PaymentFailureContent() {
  const router = useRouter()
  const [failureDetails, setFailureDetails] = useState<FailureDetails>({
    transaction_id: null,
    error_message: null,
    retry_count: 0,
  })
  const [mounted, setMounted] = useState(false)
  const [retryAttempts, setRetryAttempts] = useState(0)
  const maxRetries = 3

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    setMounted(true)
    
    // Initialize immediately, then try tracking
    const initParams = () => {
      try {
        if (typeof window !== 'undefined' && window.location && window.location.search) {
          const urlParams = new URLSearchParams(window.location.search)
          const txnid = urlParams.get('txnid') || urlParams.get('TXNID') || urlParams.get('transaction_id')
          const errorMsg = urlParams.get('error') || urlParams.get('message') || urlParams.get('errorMessage') || urlParams.get('error_message')
          
          const failureDetails = {
            transaction_id: txnid,
            error_message: errorMsg || 'Payment could not be processed. Please try again.',
            retry_count: 0,
          }
          
          setFailureDetails(failureDetails)
          
          // Track failure page view and failure event (wrap in try-catch to prevent breaking the page)
          // Delay tracking slightly to ensure page is fully rendered
          setTimeout(() => {
            try {
              trackDonationFailurePageView(txnid || undefined, errorMsg || undefined)
              trackDonationFailure({
                transaction_id: txnid || undefined,
                error_reason: errorMsg || 'unknown',
              })
            } catch (trackingError) {
              console.warn('Error tracking failure event:', trackingError)
              // Don't break the page if tracking fails
            }
          }, 100)
        } else {
          // No URL params, set default message
          setFailureDetails({
            transaction_id: null,
            error_message: 'Payment could not be processed. Please try again.',
            retry_count: 0,
          })
        }
      } catch (e) {
        console.error('Error reading URL params:', e)
        const failureDetails = {
          transaction_id: null,
          error_message: 'Payment could not be processed. Please try again.',
          retry_count: 0,
        }
        setFailureDetails(failureDetails)
        // Track error silently
        setTimeout(() => {
          try {
            trackDonationFailurePageView(undefined, 'error_reading_params')
            trackDonationFailure({
              error_reason: 'error_reading_params',
            })
          } catch (trackingError) {
            // Silently ignore tracking errors
          }
        }, 100)
      }
    }
    
    // Initialize immediately (no delay)
    initParams()
  }, [])

  const handleRetry = () => {
    if (retryAttempts >= maxRetries) {
      return
    }
    
    const newRetryAttempts = retryAttempts + 1
    setRetryAttempts(newRetryAttempts)
    
    // Redirect to donation page with pre-filled transaction ID if available
    if (failureDetails.transaction_id) {
      router.push(`/donate?retry=${newRetryAttempts}&txnid=${failureDetails.transaction_id}`)
    } else {
      router.push(`/donate?retry=${newRetryAttempts}`)
    }
  }

  if (!mounted || typeof window === 'undefined') {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  const canRetry = retryAttempts < maxRetries
  const retriesRemaining = maxRetries - retryAttempts

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          {/* Failure Header */}
          <div className="text-center mb-8">
            <div className="mb-6 flex justify-center">
              <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-16 h-16 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-4 text-red-600">
              Payment Failed
            </h1>
            <p className="text-xl text-gray-600">
              We were unable to process your payment
            </p>
          </div>

          {/* Error Message */}
          <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-6 rounded">
            <h2 className="text-lg font-semibold text-red-800 mb-2">Error Details</h2>
            <p className="text-red-700 mb-2">
              {failureDetails.error_message || 'Your payment could not be processed due to a technical issue. Please try again.'}
            </p>
            {failureDetails.transaction_id && (
              <p className="text-sm text-red-600 mt-2">
                <strong>Transaction ID:</strong> {failureDetails.transaction_id}
              </p>
            )}
          </div>

          {/* Retry Information */}
          {canRetry ? (
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-6 rounded">
              <h3 className="text-lg font-semibold text-blue-800 mb-2">
                Retry Payment
              </h3>
              <p className="text-blue-700 mb-4">
                You have <strong>{retriesRemaining}</strong> {retriesRemaining === 1 ? 'attempt' : 'attempts'} remaining.
              </p>
              <p className="text-sm text-blue-600">
                Please check your payment details and try again. If the issue persists, please contact our support team.
              </p>
            </div>
          ) : (
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-6 rounded">
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                Maximum Retry Attempts Reached
              </h3>
              <p className="text-yellow-700 mb-2">
                You have reached the maximum number of retry attempts ({maxRetries}).
              </p>
              <p className="text-yellow-700">
                Please wait for some time before trying again, or contact our support team for assistance.
              </p>
            </div>
          )}

          {/* Common Issues */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Common Issues & Solutions</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span><strong>Insufficient funds:</strong> Please ensure your account has sufficient balance.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span><strong>Network issues:</strong> Check your internet connection and try again.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span><strong>Card declined:</strong> Contact your bank to verify the transaction.</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span><strong>Session timeout:</strong> Please complete the payment within the time limit.</span>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {canRetry ? (
              <button
                onClick={handleRetry}
                className="bg-gradient-primary text-white px-8 py-3 rounded-full hover:opacity-90 transition text-center font-semibold"
              >
                Retry Payment ({retriesRemaining} {retriesRemaining === 1 ? 'attempt' : 'attempts'} left)
              </button>
            ) : (
              <Link
                href="/donate"
                className="bg-gradient-primary text-white px-8 py-3 rounded-full hover:opacity-90 transition text-center font-semibold"
              >
                Try Again Later
              </Link>
            )}
            <Link
              href="/"
              className="bg-white text-primary-600 px-8 py-3 rounded-full border-2 border-primary-600 hover:bg-gray-50 transition text-center font-semibold"
            >
              Return to Home
            </Link>
            <Link
              href="/contact-us"
              className="bg-white text-gray-600 px-8 py-3 rounded-full border-2 border-gray-300 hover:bg-gray-50 transition text-center font-semibold"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function PaymentFailurePage() {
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
      <PaymentFailureContent />
    </Suspense>
  )
}



