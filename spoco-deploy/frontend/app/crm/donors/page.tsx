'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FiArrowLeft, FiPlus, FiEdit, FiLink as FiLinkIcon } from 'react-icons/fi'

export default function CrmDonorsPage() {
  const router = useRouter()
  const [donors, setDonors] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: '',
    team_id: '',
    cause_id: '',
    event_id: '',
    donation_type: '',
    donation_target: 'team',
    purpose: '',
    event_purpose: '',
    student_donation_type: '',
    amount: '',
    is_recurring: false,
    recurring_frequency: 'monthly',
    recurring_start_date: '',
    show_on_wall: false,
    display_name: '',
  })
  const [teams, setTeams] = useState<any[]>([])
  const [causes, setCauses] = useState<any[]>([])
  const [events, setEvents] = useState<any[]>([])

  useEffect(() => {
    const token = localStorage.getItem('crm_token')
    if (!token) {
      router.push('/crm/login')
      return
    }
    fetchDonors()
    fetchTeams()
    fetchCauses()
    fetchEvents()
  }, [router])

  const fetchTeams = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/teams`)
      if (!response.ok) {
        console.error('Failed to fetch teams:', response.statusText)
        setTeams([])
        return
      }
      const data = await response.json()
      // Ensure data is an array
      setTeams(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching teams:', error)
      setTeams([])
    }
  }

  const fetchCauses = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/causes`)
      if (!response.ok) {
        console.error('Failed to fetch causes:', response.statusText)
        setCauses([])
        return
      }
      const data = await response.json()
      setCauses(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching causes:', error)
      setCauses([])
    }
  }

  const fetchEvents = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/events`)
      if (!response.ok) {
        console.error('Failed to fetch events:', response.statusText)
        setEvents([])
        return
      }
      const data = await response.json()
      setEvents(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching events:', error)
      setEvents([])
    }
  }

  const fetchDonors = async () => {
    const token = localStorage.getItem('crm_token')

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/crm/donors`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.status === 401) {
        router.push('/crm/login')
        return
      }

      const data = await response.json()
      setDonors(data)
    } catch (error) {
      console.error('Error fetching donors:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('crm_token')

    // Prepare form data, converting empty strings to null for optional fields
    const submitData: any = {
      ...formData,
      team_id: formData.donation_target === 'team' ? (formData.team_id || null) : null,
      cause_id: formData.donation_target === 'team' ? (formData.cause_id || null) : null,
      event_id: formData.donation_target === 'event' ? (formData.event_id || null) : null,
      event_purpose: formData.donation_target === 'event' ? (formData.event_purpose || null) : null,
      student_donation_type: formData.donation_target === 'student' ? (formData.student_donation_type || null) : null,
      purpose: formData.purpose || null,
      phone: formData.phone || null,
      notes: formData.notes || null,
      amount: formData.amount ? parseFloat(formData.amount) : null,
      is_recurring: formData.is_recurring || false,
      recurring_frequency: formData.is_recurring ? formData.recurring_frequency : null,
      recurring_start_date: formData.is_recurring ? formData.recurring_start_date : null,
      show_on_wall: formData.show_on_wall || false,
      display_name: formData.show_on_wall ? (formData.display_name || null) : null,
      donation_type: formData.donation_type || null,
      donation_target: formData.donation_target || 'team',
    }

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/crm/donors`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(submitData),
      })

      if (response.ok) {
        setShowAddForm(false)
        setFormData({ 
          name: '', email: '', phone: '', notes: '', 
          team_id: '', cause_id: '', event_id: '', 
          donation_type: '', donation_target: 'team',
          purpose: '', event_purpose: '', student_donation_type: '',
          amount: '', is_recurring: false, 
          recurring_frequency: 'monthly', recurring_start_date: '',
          show_on_wall: false, display_name: ''
        })
        fetchDonors()
      }
    } catch (error) {
      console.error('Error adding donor:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'donated':
        return 'bg-green-100 text-green-800'
      case 'committed':
        return 'bg-blue-100 text-blue-800'
      case 'interested':
        return 'bg-yellow-100 text-yellow-800'
      case 'declined':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>Loading donors...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/crm/dashboard"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
        >
          <FiArrowLeft />
          Back to Dashboard
        </Link>

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Donor Management</h1>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="inline-flex items-center gap-2 bg-gradient-primary text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
          >
            <FiPlus />
            {showAddForm ? 'Cancel' : 'Add New Donor'}
          </button>
        </div>

        {showAddForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Add New Donor</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Donation Type
                  </label>
                  <select
                    value={formData.donation_type}
                    onChange={(e) => setFormData({ ...formData, donation_type: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  >
                    <option value="">Select donation type</option>
                    <option value="individual">Individual</option>
                    <option value="company">Company</option>
                    <option value="csr">CSR</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Donation Target
                  </label>
                  <select
                    value={formData.donation_target}
                    onChange={(e) => setFormData({ ...formData, donation_target: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  >
                    <option value="team">Team</option>
                    <option value="event">Event</option>
                    <option value="student">Student</option>
                  </select>
                </div>
                {formData.donation_target === 'team' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Cause (Optional)
                      </label>
                      <select
                        value={formData.cause_id}
                        onChange={(e) => setFormData({ ...formData, cause_id: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                      >
                        <option value="">Select a cause</option>
                        {Array.isArray(causes) && causes.length > 0 ? (
                          causes.map((cause) => (
                            <option key={cause.id} value={cause.id}>
                              {cause.name}
                            </option>
                          ))
                        ) : (
                          <option value="" disabled>Loading causes...</option>
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Team (Optional)
                      </label>
                      <select
                        value={formData.team_id}
                        onChange={(e) => setFormData({ ...formData, team_id: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                      >
                        <option value="">Select a team</option>
                        {Array.isArray(teams) && teams.length > 0 ? (
                          teams.map((team) => (
                            <option key={team.id} value={team.id}>
                              {team.name}
                            </option>
                          ))
                        ) : (
                          <option value="" disabled>Loading teams...</option>
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Purpose (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.purpose}
                        onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                        placeholder="e.g., Equipment, Training, Event sponsorship"
                      />
                    </div>
                  </>
                )}
                {formData.donation_target === 'event' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Event
                      </label>
                      <select
                        value={formData.event_id}
                        onChange={(e) => setFormData({ ...formData, event_id: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                      >
                        <option value="">Select an event</option>
                        {Array.isArray(events) && events.length > 0 ? (
                          events.map((event) => (
                            <option key={event.id} value={event.id}>
                              {event.title}
                            </option>
                          ))
                        ) : (
                          <option value="" disabled>Loading events...</option>
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Event Purpose
                      </label>
                      <select
                        value={formData.event_purpose}
                        onChange={(e) => setFormData({ ...formData, event_purpose: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                      >
                        <option value="">Select purpose</option>
                        <option value="food">Food</option>
                        <option value="snacks">Snacks</option>
                        <option value="water">Water</option>
                        <option value="ground">Ground</option>
                        <option value="event_organization">Event Organization</option>
                        <option value="chairs">Chairs</option>
                        <option value="tents">Tents</option>
                        <option value="sound_system">Sound System</option>
                        <option value="medals">Medals</option>
                        <option value="trophies">Trophies</option>
                        <option value="others">Others</option>
                      </select>
                    </div>
                  </>
                )}
                {formData.donation_target === 'student' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Student Donation Type
                    </label>
                    <select
                      value={formData.student_donation_type}
                      onChange={(e) => setFormData({ ...formData, student_donation_type: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                    >
                      <option value="">Select type</option>
                      <option value="books">Books</option>
                      <option value="uniforms">Uniforms</option>
                      <option value="shoes">Shoes</option>
                      <option value="stationery">Stationery</option>
                      <option value="sports_equipment">Sports Equipment</option>
                      <option value="nutrition">Nutrition</option>
                      <option value="others">Others</option>
                    </select>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount (Optional)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                    placeholder="Enter donation amount"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_recurring"
                    checked={formData.is_recurring}
                    onChange={(e) => setFormData({ ...formData, is_recurring: e.target.checked })}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <label htmlFor="is_recurring" className="ml-2 text-sm font-medium text-gray-700">
                    Make this a recurring donation
                  </label>
                </div>
                {formData.is_recurring && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Recurring Frequency
                      </label>
                      <select
                        value={formData.recurring_frequency}
                        onChange={(e) => setFormData({ ...formData, recurring_frequency: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                      >
                        <option value="monthly">Monthly</option>
                        <option value="quarterly">Quarterly</option>
                        <option value="yearly">Yearly</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Start Date
                      </label>
                      <input
                        type="date"
                        value={formData.recurring_start_date}
                        onChange={(e) => setFormData({ ...formData, recurring_start_date: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                      />
                    </div>
                  </>
                )}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="show_on_wall"
                    checked={formData.show_on_wall}
                    onChange={(e) => setFormData({ ...formData, show_on_wall: e.target.checked })}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <label htmlFor="show_on_wall" className="ml-2 text-sm font-medium text-gray-700">
                    Show this contribution on the donor wall
                  </label>
                </div>
                {formData.show_on_wall && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Display Name (Optional - defaults to donor name)
                    </label>
                    <input
                      type="text"
                      value={formData.display_name}
                      onChange={(e) => setFormData({ ...formData, display_name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                      placeholder="Name to display on donor wall"
                    />
                  </div>
                )}
              </div>
              <button
                type="submit"
                className="bg-gradient-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition"
              >
                Add Donor
              </button>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Phone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Follow-up
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {donors.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No donors found. Add your first donor to get started.
                    </td>
                  </tr>
                ) : (
                  donors.map((fundraiserDonor: any) => (
                    <tr key={fundraiserDonor.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {fundraiserDonor.donor?.name || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {fundraiserDonor.donor?.email || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {fundraiserDonor.donor?.phone || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                            fundraiserDonor.status
                          )}`}
                        >
                          {fundraiserDonor.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {fundraiserDonor.follow_up_date
                          ? new Date(fundraiserDonor.follow_up_date).toLocaleDateString()
                          : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <Link
                          href={`/crm/donors/${fundraiserDonor.id}`}
                          className="text-primary-600 hover:text-primary-900 inline-flex items-center gap-1"
                        >
                          <FiEdit />
                          Manage
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}










