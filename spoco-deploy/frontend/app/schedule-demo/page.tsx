'use client'

import { useState, useRef } from 'react'
import axios from 'axios'
import Link from 'next/link'
import GoogleReCaptcha, { GoogleReCaptchaRef } from '@/components/GoogleReCaptcha'

const teams = [
  { id: 'athletics', name: 'Athletics' },
  { id: 'atya-patya', name: 'Atya-Patya' },
  { id: 'cycling', name: 'Cycling' },
  { id: 'sepak-takraw', name: 'Sepak Takraw' },
  { id: 'hockey', name: 'Hockey' },
  { id: 'kho-kho', name: 'Kho-Kho' },
  { id: 'wrestling', name: 'Wrestling' },
  { id: 'malkhamb', name: 'Malkhamb' },
]

export default function ScheduleDemoPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    preferred_date: '',
    preferred_time: '',
    team: '',
    discussion_topic: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null)
  const recaptchaRef = useRef<GoogleReCaptchaRef>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate reCAPTCHA
    const token = recaptchaRef.current?.getValue()
    if (!token) {
      setError('Please complete the reCAPTCHA verification')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/v1/contact`,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          preferred_date: formData.preferred_date,
          preferred_time: formData.preferred_time,
          team: formData.team,
          discussion_topic: formData.discussion_topic,
          message: formData.message,
          subject: 'Schedule Demo Request',
          recaptcha_token: token,
        }
      )

      if (response.data.success) {
        setSuccess(true)
        setFormData({ 
          name: '', 
          email: '', 
          phone: '', 
          preferred_date: '', 
          preferred_time: '', 
          team: '', 
          discussion_topic: '', 
          message: '' 
        })
        setRecaptchaToken(null)
        recaptchaRef.current?.reset()
      } else {
        setError(response.data.message || 'Failed to submit. Please try again.')
      }
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Failed to submit. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-primary-600">
            Schedule a Demo
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Fill out the form below and we'll get back to you soon.
          </p>

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 mb-2">
                Thank you! We've received your request and will contact you soon.
              </p>
              <p className="text-sm text-green-700">
                A confirmation email has been sent to your email address. Please check your inbox.
              </p>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900 bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900 bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900">
                  Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900 bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900">
                  Which Team *
                </label>
                <select
                  required
                  value={formData.team}
                  onChange={(e) => setFormData({ ...formData, team: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900 bg-white"
                >
                  <option value="">Select a team</option>
                  {teams.map((team) => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900">
                  Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.preferred_date}
                  onChange={(e) => setFormData({ ...formData, preferred_date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900 bg-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900">
                  Preferred Time *
                </label>
                <input
                  type="time"
                  required
                  value={formData.preferred_time}
                  onChange={(e) => setFormData({ ...formData, preferred_time: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900 bg-white"
                />
              </div>
            </div>

            {/* Discussion Topic */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900">
                What would you like to discuss? *
              </label>
              <textarea
                rows={4}
                required
                value={formData.discussion_topic}
                onChange={(e) => setFormData({ ...formData, discussion_topic: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900"
                placeholder="Please describe what you would like to discuss during the demo..."
              />
            </div>

            {/* Additional Message */}
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900">
                Additional Message
              </label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-gray-900"
                placeholder="Any additional information or questions..."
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
                setError('reCAPTCHA error. Please try again.')
              }}
            />

            <button
              type="submit"
              disabled={loading || !recaptchaToken}
              className="w-full bg-gradient-primary text-white py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

