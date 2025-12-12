'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FiCheckCircle, FiX } from 'react-icons/fi'
import GoogleReCaptcha, { GoogleReCaptchaRef } from '@/components/GoogleReCaptcha'

const occupationOptions = [
  'Business',
  'Content Creation',
  'Engineer',
  'Photographer',
  'Student',
  'Teacher',
  'Social Worker',
  'Doctor',
  'Website and Tech Support',
  'Videographer or Video Editor',
  'Sports or Mental Health Counselor',
  'Others',
]

const volunteerWorkOptions = [
  'Event Management',
  'Fundraising Activities',
  'Mental Health Counselling',
  'Physiotherapist',
  'Sports Counselling',
  'Social Media Volunteering',
  'Others',
]

const visitingStatusOptions = ['Daily', 'Weekend', 'Weekly', 'As per company\'s calendar']

// Indian States List
const indianStates = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
]

export default function VolunteerRegistrationPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    residential_phone: '',
    street_address: '',
    city: '',
    zip_code: '',
    state: '',
    country: '',
    occupation: '',
    volunteer_work: '',
    visiting_status: '',
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null)
  const recaptchaRef = useRef<GoogleReCaptchaRef>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' })
    }
  }

  const validate = () => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required'
    if (!formData.street_address.trim()) newErrors.street_address = 'Street Address is required'
    if (!formData.city.trim()) newErrors.city = 'City is required'
    if (!formData.zip_code.trim()) {
      newErrors.zip_code = 'Zip code is required'
    } else if (!/^\d{6}$/.test(formData.zip_code.trim())) {
      newErrors.zip_code = 'Zip code must be exactly 6 digits (Indian format)'
    }
    if (!formData.state.trim()) newErrors.state = 'State is required'
    if (!formData.country.trim()) newErrors.country = 'Country is required'
    if (!formData.occupation) newErrors.occupation = 'Occupation is required'
    if (!formData.volunteer_work) newErrors.volunteer_work = 'Volunteer Work is required'
    if (!formData.visiting_status) newErrors.visiting_status = 'Visiting Status is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validate()) return

    // Validate reCAPTCHA
    const token = recaptchaRef.current?.getValue()
    if (!token) {
      setErrors({ submit: 'Please complete the reCAPTCHA verification' })
      return
    }

    setLoading(true)
    setSuccess(false)

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/volunteer-register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          recaptcha_token: token,
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSuccess(true)
        setFormData({
          name: '',
          email: '',
          phone: '',
          residential_phone: '',
          street_address: '',
          city: '',
          zip_code: '',
          state: '',
          country: '',
          occupation: '',
          volunteer_work: '',
          visiting_status: '',
        })
        setRecaptchaToken(null)
        recaptchaRef.current?.reset()
        
        // Redirect after 3 seconds
        setTimeout(() => {
          router.push('/be-a-volunteer')
        }, 3000)
      } else {
        setErrors({ submit: data.message || 'Failed to submit form. Please try again.' })
      }
    } catch (error) {
      setErrors({ submit: 'An unexpected error occurred. Please try again later.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Link
              href="/be-a-volunteer"
              className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4 transition"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Be a Volunteer
            </Link>
            <h1 className="text-4xl font-bold mb-4 text-gray-800">Volunteer Registration</h1>
            <p className="text-gray-600">
              Join SPOCO as a volunteer and make a difference in young athletes' lives
            </p>
          </div>

          {/* Success Message */}
          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
              <div className="flex items-center">
                <FiCheckCircle className="text-green-600 mr-3" size={24} />
                <div>
                  <h3 className="text-green-800 font-semibold text-lg">Thank You for Your Registration!</h3>
                  <p className="text-green-700 mt-1">
                    We have received your volunteer registration form. We appreciate your interest in volunteering with SPOCO and will contact you soon.
                  </p>
                  <p className="text-green-600 mt-2 text-sm">
                    You will receive a confirmation email shortly.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your full name"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="your.email@example.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white ${
                      errors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="+91 9876543210"
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="residential_phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Residential Phone No.
                  </label>
                  <input
                    type="tel"
                    id="residential_phone"
                    name="residential_phone"
                    value={formData.residential_phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white"
                    placeholder="+91 9876543210"
                  />
                </div>
              </div>

              {/* Street Address */}
              <div>
                <label htmlFor="street_address" className="block text-sm font-medium text-gray-700 mb-2">
                  Street Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="street_address"
                  name="street_address"
                  value={formData.street_address}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white ${
                    errors.street_address ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter your street address"
                />
                {errors.street_address && (
                  <p className="text-red-500 text-sm mt-1">{errors.street_address}</p>
                )}
              </div>

              {/* City, Zip Code */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white ${
                      errors.city ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter city"
                  />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label htmlFor="zip_code" className="block text-sm font-medium text-gray-700 mb-2">
                    Zip Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="zip_code"
                    name="zip_code"
                    value={formData.zip_code}
                    onChange={handleChange}
                    maxLength={6}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white ${
                      errors.zip_code ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter 6-digit zip code"
                  />
                  {errors.zip_code && <p className="text-red-500 text-sm mt-1">{errors.zip_code}</p>}
                </div>
              </div>

              {/* State, Country */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
                    State <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white ${
                      errors.state ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select State</option>
                    {indianStates.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                  {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
                </div>

                <div>
                  <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
                    Country <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white ${
                      errors.country ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Enter country"
                  />
                  {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
                </div>
              </div>

              {/* Occupation */}
              <div>
                <label htmlFor="occupation" className="block text-sm font-medium text-gray-700 mb-2">
                  Occupation <span className="text-red-500">*</span>
                </label>
                <select
                  id="occupation"
                  name="occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white ${
                    errors.occupation ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Occupation</option>
                  {occupationOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.occupation && <p className="text-red-500 text-sm mt-1">{errors.occupation}</p>}
              </div>

              {/* Volunteer Work */}
              <div>
                <label htmlFor="volunteer_work" className="block text-sm font-medium text-gray-700 mb-2">
                  Volunteer Work <span className="text-red-500">*</span>
                </label>
                <select
                  id="volunteer_work"
                  name="volunteer_work"
                  value={formData.volunteer_work}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white ${
                    errors.volunteer_work ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Volunteer Work</option>
                  {volunteerWorkOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.volunteer_work && (
                  <p className="text-red-500 text-sm mt-1">{errors.volunteer_work}</p>
                )}
              </div>

              {/* Visiting Status */}
              <div>
                <label htmlFor="visiting_status" className="block text-sm font-medium text-gray-700 mb-2">
                  Visiting Status <span className="text-red-500">*</span>
                </label>
                <select
                  id="visiting_status"
                  name="visiting_status"
                  value={formData.visiting_status}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-900 bg-white ${
                    errors.visiting_status ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select Visiting Status</option>
                  {visitingStatusOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.visiting_status && (
                  <p className="text-red-500 text-sm mt-1">{errors.visiting_status}</p>
                )}
              </div>

              {/* Submit Error */}
              {errors.submit && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-700">{errors.submit}</p>
                </div>
              )}

              {/* reCAPTCHA */}
              <GoogleReCaptcha
                ref={recaptchaRef}
                onChange={(token) => setRecaptchaToken(token)}
                onExpired={() => {
                  setRecaptchaToken(null)
                  recaptchaRef.current?.reset()
                }}
                onError={() => {
                  setRecaptchaToken(null)
                  setErrors({ submit: 'reCAPTCHA error. Please try again.' })
                }}
              />

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading || !recaptchaToken}
                  className="w-full bg-gradient-primary text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? 'Submitting...' : 'Submit Registration'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}










