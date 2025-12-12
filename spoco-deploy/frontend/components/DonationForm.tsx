'use client'

import { useState, useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import {
  trackDonationPageView,
  trackDonationInitiated,
  trackPaymentMethodSelected,
  trackDonationAmountSelected,
} from '@/utils/tracking'
import GoogleReCaptcha, { GoogleReCaptchaRef } from '@/components/GoogleReCaptcha'

interface DonationFormData {
  name: string
  email: string
  phone: string
  donation_type?: 'individual' | 'company' | 'csr'
  donation_target?: 'team' | 'event' | 'student'
  amount: number
  cause_id: string
  team_id: string
  event_id?: string
  event_purpose?: string
  student_donation_type?: string
  purpose?: string
  payment_method: 'payu' | 'bank_transfer'
  show_on_wall: boolean
  display_name?: string
  is_recurring: boolean
  recurring_frequency?: 'monthly' | 'quarterly' | 'yearly'
  recurring_start_date?: string
}

interface DonationFormProps {
  defaultCauseId?: number
  defaultTeamSlug?: string
  defaultDonationType?: 'individual' | 'company' | 'csr'
  defaultDonationTarget?: 'team' | 'event' | 'student'
  defaultEventSlug?: string
}

export default function DonationForm({
  defaultCauseId,
  defaultTeamSlug,
  defaultDonationType,
  defaultDonationTarget,
  defaultEventSlug,
}: DonationFormProps) {
  const [causes, setCauses] = useState<any[]>([])
  const [teams, setTeams] = useState<any[]>([])
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedCause, setSelectedCause] = useState<any>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null)
  const recaptchaRef = useRef<GoogleReCaptchaRef>(null)

  // Pre-defined amounts based on donation type
  const predefinedAmounts = {
    individual: [2000, 4000, 5000],
    company: [10000, 20000, 30000],
    csr: [50000, 70000, 80000],
  }

  // Static team options
  const staticTeams = [
    { id: 'atya-patya', name: 'Atya Patya' },
    { id: 'kho-kho', name: 'Kho Kho' },
    { id: 'wrestling', name: 'Wrestling' },
    { id: 'cycling', name: 'Cycling' },
    { id: 'athletics', name: 'Athletics' },
    { id: 'hockey', name: 'Hockey' },
    { id: 'sepak-takraw', name: 'Sepak Takraw' },
    { id: 'malkhamb', name: 'Malkhamb' },
  ]

  // Static cause options
  const staticCauses = [
    { id: 'nutrition', name: 'Nutrition' },
    { id: 'transportation', name: 'Transportation or Travelling' },
    { id: 'jersey', name: 'Jersey' },
    { id: 'shoes', name: 'Shoes' },
    { id: 'accessories', name: 'Accessories (Helmets, Pads, Hockey Sticks and Others)' },
    { id: 'others', name: 'Others' },
  ]

  // Event purpose options
  const eventPurposeOptions = [
    { id: 'food', name: 'Food' },
    { id: 'snacks', name: 'Snacks' },
    { id: 'water', name: 'Water' },
    { id: 'ground', name: 'Ground' },
    { id: 'event_organization', name: 'Event Organization' },
    { id: 'chairs', name: 'Chairs' },
    { id: 'tents', name: 'Tents' },
    { id: 'sound_system', name: 'Sound System' },
    { id: 'medals', name: 'Medals' },
    { id: 'trophies', name: 'Trophies' },
    { id: 'others', name: 'Others' },
  ]

  // Student donation type options
  const studentDonationTypes = [
    { id: 'books', name: 'Books' },
    { id: 'uniforms', name: 'Uniforms' },
    { id: 'shoes', name: 'Shoes' },
    { id: 'stationery', name: 'Stationery' },
    { id: 'sports_equipment', name: 'Sports Equipment' },
    { id: 'nutrition', name: 'Nutrition' },
    { id: 'others', name: 'Others' },
  ]

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<DonationFormData>({
    defaultValues: {
      payment_method: 'payu',
      show_on_wall: false,
      is_recurring: false,
      cause_id: defaultCauseId?.toString(),
      donation_type: defaultDonationType,
      donation_target: defaultDonationTarget || 'team',
    },
  })

  const watchedDonationType = watch('donation_type')
  const watchedDonationTarget = watch('donation_target')

  const isRecurring = watch('is_recurring')
  const selectedCauseId = watch('cause_id')

  useEffect(() => {
    // Track donation page view
    trackDonationPageView(watchedDonationTarget || defaultDonationTarget)

    // Fetch causes
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/v1/causes`)
      .then((res) => {
        setCauses(res.data)
      })
      .catch((error) => {
        console.error('Error fetching causes:', error)
        // Set empty array if API fails
        setCauses([])
      })

    // Fetch teams
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/v1/teams`)
      .then((res) => {
        setTeams(res.data)
      })
      .catch((error) => {
        console.error('Error fetching teams:', error)
        // Set empty array if API fails
        setTeams([])
      })

    // Fetch upcoming events
    import('@/data/events').then((module) => {
      const upcoming = module.getUpcomingEvents()
      setUpcomingEvents(upcoming)
    })
  }, [])

  useEffect(() => {
    if (selectedCauseId) {
      const cause = causes.find((c) => c.id === parseInt(selectedCauseId))
      setSelectedCause(cause)
    }
  }, [selectedCauseId, causes])

  // Pre-select team if defaultTeamSlug is provided
  useEffect(() => {
    if (defaultTeamSlug) {
      const team = staticTeams.find((t) => t.id === defaultTeamSlug)
      if (team) {
        setValue('team_id', team.id)
      }
    }
  }, [defaultTeamSlug, setValue])

  // Pre-select event if defaultEventSlug is provided
  useEffect(() => {
    if (defaultEventSlug && upcomingEvents.length > 0) {
      const event = upcomingEvents.find((e) => e.slug === defaultEventSlug)
      if (event) {
        setValue('event_id', event.id)
      }
    }
  }, [defaultEventSlug, upcomingEvents, setValue])

  const onSubmit = async (data: DonationFormData) => {
    // Prevent duplicate submissions
    if (isSubmitting || loading) {
      return
    }

    // Validate reCAPTCHA
    const token = recaptchaRef.current?.getValue()
    if (!token) {
      alert('Please complete the reCAPTCHA verification')
      return
    }
    
    setIsSubmitting(true)
    setLoading(true)
    try {
      // Prepare submission data based on donation_target
      const donationTarget = data.donation_target || 'team' // Default to 'team' if not set
      
      // Start with only the essential fields
      const submissionData: any = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        amount: data.amount,
        donation_target: donationTarget, // Always include donation_target
        payment_method: data.payment_method,
        show_on_wall: data.show_on_wall,
        is_recurring: data.is_recurring,
        recaptcha_token: token, // Include reCAPTCHA token
      }

      // Add optional fields only if they have values
      if (data.display_name) submissionData.display_name = data.display_name
      if (data.purpose) submissionData.purpose = data.purpose
      if (data.donation_type) submissionData.donation_type = data.donation_type
      if (data.is_recurring) {
        if (data.recurring_frequency) submissionData.recurring_frequency = data.recurring_frequency
        if (data.recurring_start_date) submissionData.recurring_start_date = data.recurring_start_date
      }

      // Only include team-related fields if donation_target is 'team'
      if (donationTarget === 'team') {
        if (data.cause_id) submissionData.cause_id = data.cause_id
        if (data.team_id) submissionData.team_id = data.team_id
      }

      // Include event-related fields if donation_target is 'event'
      if (donationTarget === 'event') {
        if (data.event_id) submissionData.event_id = data.event_id
        if (data.event_purpose) submissionData.event_purpose = data.event_purpose
      }

      // Include student-related fields if donation_target is 'student'
      if (donationTarget === 'student') {
        if (data.student_donation_type) submissionData.student_donation_type = data.student_donation_type
      }

      // Track donation initiation
      trackDonationInitiated({
        amount: data.amount,
        donation_type: data.donation_type,
        donation_target: donationTarget,
        payment_method: data.payment_method,
        cause_id: submissionData.cause_id,
        team_id: submissionData.team_id,
        event_id: submissionData.event_id,
      })

      // Track payment method selection
      trackPaymentMethodSelected(data.payment_method, data.amount)

      // Log submission data for debugging
      console.log('Submitting donation with data:', submissionData)
      console.log('Donation target:', donationTarget)

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/v1/donations/initiate`,
        submissionData,
        {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
        }
      )

      if (response.data.success) {
        if (data.payment_method === 'payu' && response.data.payment_data) {
          // Redirect to PayU payment page
          const form = document.createElement('form')
          form.method = 'POST'
          form.action = response.data.payment_data.payment_url

          Object.entries(response.data.payment_data.form_data).forEach(([key, value]) => {
            const input = document.createElement('input')
            input.type = 'hidden'
            input.name = key
            input.value = value as string
            form.appendChild(input)
          })

          document.body.appendChild(form)
          form.submit()
        } else {
          // Bank transfer - redirect to success page with transaction ID
          if (response.data.transaction_id) {
            window.location.href = `/donation/success?txnid=${response.data.transaction_id}&method=bank_transfer`
          } else {
            // Fallback if transaction_id is not available
            console.error('Transaction ID not found in response:', response.data)
            alert('Donation submitted successfully! Please check your email for bank transfer instructions.')
            window.location.href = `/donation/success?method=bank_transfer`
          }
        }
      } else {
        throw new Error(response.data.message || 'Failed to process donation')
      }
    } catch (error: any) {
      console.error('Donation error:', error)
      console.error('Error response:', error.response?.data)
      let errorMessage = 'Something went wrong. Please try again.'
      
      if (error.response) {
        // Server responded with error
        if (error.response.data?.errors) {
          // Validation errors
          const errors = error.response.data.errors
          const errorList = Object.entries(errors)
            .map(([field, messages]) => {
              const messagesArray = Array.isArray(messages) ? messages : [messages]
              return `${field}: ${messagesArray.join(', ')}`
            })
            .join('\n')
          errorMessage = `Validation errors:\n${errorList}`
          // Also log to console for debugging
          console.error('Validation errors:', errors)
        } else if (error.response.data?.message) {
          errorMessage = error.response.data.message
        } else if (error.response.status === 429) {
          errorMessage = 'Too many requests. Please wait 60 seconds before trying again. If the issue persists, please contact support.'
        } else {
          errorMessage = `Error ${error.response.status}: ${error.response.statusText}`
        }
      } else if (error.request) {
        // Request was made but no response received
        errorMessage = 'Unable to connect to server. Please check your internet connection and ensure the backend server is running.'
      } else {
        // Something else happened
        errorMessage = error.message || 'An unexpected error occurred'
      }
      
      // Show error in a better way - using React state instead of DOM manipulation
      console.error('Donation submission error:', error)
      alert(errorMessage)
      setLoading(false)
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Personal Information */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-primary-600">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900">Name *</label>
              <input
                type="text"
                {...register('name', { required: 'Name is required' })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900">Email *</label>
              <input
                type="email"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address',
                  },
                })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900">Phone *</label>
              <input
                type="tel"
                {...register('phone', { required: 'Phone number is required' })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900">Donation Type *</label>
              <select
                {...register('donation_type', { required: 'Donation type is required' })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
              >
                <option value="">Select donation type</option>
                <option value="individual">Individual</option>
                <option value="company">Company</option>
                <option value="csr">CSR</option>
              </select>
              {errors.donation_type && (
                <p className="text-red-500 text-sm mt-1">{errors.donation_type.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Donation Details */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-primary-600">Donation Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900">
                What do you want to donate for? <span className="text-red-500">*</span>
              </label>
              <select
                {...register('donation_target', { required: 'Please select donation target' })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
              >
                <option value="team">Team</option>
                <option value="event">Event</option>
                <option value="student">Sponsor a student</option>
              </select>
              {errors.donation_target && (
                <p className="text-red-500 text-sm mt-1">{errors.donation_target.message}</p>
              )}
            </div>

            {/* Team Selection - Show only if donation_target is 'team' */}
            {watchedDonationTarget === 'team' && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-900">
                    Select Cause <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register('cause_id', { 
                      required: watchedDonationTarget === 'team' ? 'Please select a cause' : false 
                    })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  >
                    <option value="">Select a cause</option>
                    {staticCauses.map((cause) => (
                      <option key={cause.id} value={cause.id}>
                        {cause.name}
                      </option>
                    ))}
                  </select>
                  {errors.cause_id && (
                    <p className="text-red-500 text-sm mt-1">{errors.cause_id.message}</p>
                  )}
                </div>

                {selectedCause && selectedCause.supports_recurring && (
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-800">
                      This cause supports recurring donations!
                    </p>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-900">
                    Select Team <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register('team_id', { 
                      required: watchedDonationTarget === 'team' ? 'Please select a team' : false 
                    })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  >
                    <option value="">Select a team</option>
                    {staticTeams.map((team) => (
                      <option key={team.id} value={team.id}>
                        {team.name}
                      </option>
                    ))}
                  </select>
                  {errors.team_id && (
                    <p className="text-red-500 text-sm mt-1">{errors.team_id.message}</p>
                  )}
                </div>
              </>
            )}

            {/* Event Selection - Show only if donation_target is 'event' */}
            {watchedDonationTarget === 'event' && (
              <>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-900">
                    Select Event <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register('event_id', { 
                      required: watchedDonationTarget === 'event' ? 'Please select an event' : false 
                    })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  >
                    <option value="">Select an event</option>
                    {upcomingEvents.map((event) => (
                      <option key={event.id} value={event.id}>
                        {event.title}
                      </option>
                    ))}
                  </select>
                  {errors.event_id && (
                    <p className="text-red-500 text-sm mt-1">{errors.event_id.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-900">
                    What do you want to sponsor for this event? <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register('event_purpose', { 
                      required: watchedDonationTarget === 'event' ? 'Please select event purpose' : false 
                    })}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  >
                    <option value="">Select purpose</option>
                    {eventPurposeOptions.map((purpose) => (
                      <option key={purpose.id} value={purpose.id}>
                        {purpose.name}
                      </option>
                    ))}
                  </select>
                  {errors.event_purpose && (
                    <p className="text-red-500 text-sm mt-1">{errors.event_purpose.message}</p>
                  )}
                </div>
              </>
            )}

            {/* Student Selection - Show only if donation_target is 'student' */}
            {watchedDonationTarget === 'student' && (
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900">
                  In what way do you want to donate? <span className="text-red-500">*</span>
                </label>
                <select
                  {...register('student_donation_type', { 
                    required: watchedDonationTarget === 'student' ? 'Please select donation type' : false 
                  })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                >
                  <option value="">Select donation type</option>
                  {studentDonationTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.name}
                    </option>
                  ))}
                </select>
                {errors.student_donation_type && (
                  <p className="text-red-500 text-sm mt-1">{errors.student_donation_type.message}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2 text-gray-900">Donation Amount (INR) *</label>
              
              {/* Pre-defined amount buttons */}
              {watchedDonationType &&
                watchedDonationType in predefinedAmounts &&
                predefinedAmounts[watchedDonationType as keyof typeof predefinedAmounts] && (
                  <div className="mb-3 flex flex-wrap gap-2">
                    {predefinedAmounts[watchedDonationType as keyof typeof predefinedAmounts].map(
                      (amount) => (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => {
                            setValue('amount', amount)
                            trackDonationAmountSelected(amount, watchedDonationTarget)
                          }}
                          className="px-4 py-2 border-2 border-primary-500 text-primary-600 rounded-lg hover:bg-primary-50 transition font-medium"
                        >
                          ₹{amount.toLocaleString('en-IN')}
                        </button>
                      )
                    )}
                  </div>
                )}
              
              <input
                type="number"
                step="0.01"
                min="1"
                {...register('amount', {
                  required: 'Amount is required',
                  min: { value: 1, message: 'Minimum amount is ₹1' },
                })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                placeholder="Or enter custom amount"
              />
              {errors.amount && (
                <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
              )}
            </div>

            {watchedDonationTarget === 'team' && (
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900">Purpose of Donation</label>
                <textarea
                  {...register('purpose')}
                  rows={3}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  placeholder="Optional: Tell us how you'd like your donation to be used"
                />
              </div>
            )}
          </div>
        </div>

        {/* Recurring Donation */}
        <div>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              {...register('is_recurring')}
              className="w-4 h-4 text-primary-600"
            />
            <span className="text-sm font-medium text-gray-900">Make this a recurring donation</span>
          </label>

          {isRecurring && (
            <div className="mt-4 space-y-4 bg-gray-50 p-4 rounded-lg">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900">Frequency *</label>
                <select
                  {...register('recurring_frequency', {
                    required: isRecurring ? 'Frequency is required' : false,
                  })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                >
                  <option value="">Select frequency</option>
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly</option>
                  <option value="yearly">Yearly</option>
                </select>
                {errors.recurring_frequency && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.recurring_frequency.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-900">Start Date *</label>
                <input
                  type="date"
                  {...register('recurring_start_date', {
                    required: isRecurring ? 'Start date is required' : false,
                  })}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                />
                {errors.recurring_start_date && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.recurring_start_date.message}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Donor Wall */}
        <div>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              {...register('show_on_wall')}
              className="w-4 h-4 text-primary-600"
            />
            <span className="text-sm font-medium text-gray-900">
              Show my contribution on the donor wall
            </span>
          </label>
          {watch('show_on_wall') && (
            <div className="mt-2">
              <label className="block text-sm font-medium mb-2 text-gray-900">
                Display Name (optional)
              </label>
              <input
                type="text"
                {...register('display_name')}
                placeholder="Leave blank to use your name"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
              />
            </div>
          )}
        </div>

        {/* Payment Method */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-primary-600">Payment Method</h2>
          <div className="space-y-2">
            <label className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                {...register('payment_method')}
                value="payu"
                className="w-4 h-4 text-primary-600"
              />
              <span className="text-gray-900">Pay via PayU (Online Payment)</span>
            </label>
            <label className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                {...register('payment_method')}
                value="bank_transfer"
                className="w-4 h-4 text-primary-600"
              />
              <span className="text-gray-900">Pay via Bank Transfer</span>
            </label>
          </div>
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
          disabled={loading || isSubmitting || !recaptchaToken}
          className="w-full bg-gradient-primary text-white py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading || isSubmitting ? 'Processing...' : 'Proceed to Payment'}
        </button>
      </form>
    </div>
  )
}





