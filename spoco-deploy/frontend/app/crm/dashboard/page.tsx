'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FiUsers, FiCheckCircle, FiClock, FiLogOut, FiPlus, FiLink, FiDollarSign, FiImage } from 'react-icons/fi'

export default function CrmDashboardPage() {
  const router = useRouter()
  const [stats, setStats] = useState<any>(null)
  const [recentDonors, setRecentDonors] = useState<any[]>([])
  const [actualDonors, setActualDonors] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [fundraiser, setFundraiser] = useState<any>(null)

  useEffect(() => {
    const token = localStorage.getItem('crm_token')
    const fundraiserData = localStorage.getItem('crm_fundraiser')

    if (!token || !fundraiserData) {
      router.push('/crm/login')
      return
    }

    setFundraiser(JSON.parse(fundraiserData))
    fetchDashboard()
  }, [router])

  const fetchDashboard = async () => {
    const token = localStorage.getItem('crm_token')

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/crm/dashboard`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.status === 401) {
        localStorage.removeItem('crm_token')
        localStorage.removeItem('crm_fundraiser')
        router.push('/crm/login')
        return
      }

      const data = await response.json()
      setStats(data.stats)
      setRecentDonors(data.recent_donors || [])
      setActualDonors(data.actual_donors || [])
      
      // Debug: Log donor IDs to verify they exist
      if (data.actual_donors && data.actual_donors.length > 0) {
        console.log('Donors with donations:', data.actual_donors.map((d: any) => ({ id: d.id, name: d.name })))
      }
    } catch (error) {
      console.error('Error fetching dashboard:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('crm_token')
    localStorage.removeItem('crm_fundraiser')
    router.push('/crm/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>Loading dashboard...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">CRM Dashboard</h1>
              {fundraiser && (
                <p className="text-sm text-gray-600">Welcome, {fundraiser.name}</p>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition"
            >
              <FiLogOut />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Total Donors</p>
                  <p className="text-3xl font-bold text-gray-800">{stats.total_donors}</p>
                </div>
                <FiUsers className="text-4xl text-primary-500" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Number of Donations</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.completed_donations || 0}</p>
                </div>
                <FiCheckCircle className="text-4xl text-blue-500" />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Amount Raised</p>
                  <p className="text-3xl font-bold text-green-600">
                    ₹{typeof stats.total_amount_raised === 'number' 
                      ? stats.total_amount_raised.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                      : parseFloat(stats.total_amount_raised || '0').toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                </div>
                <div className="w-10 h-10 flex items-center justify-center text-3xl font-bold text-green-600">₹</div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">Pending Follow-ups</p>
                  <p className="text-3xl font-bold text-orange-600">
                    {stats.pending_followups}
                  </p>
                </div>
                <FiClock className="text-4xl text-orange-500" />
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/crm/donors"
            className="inline-flex items-center justify-center gap-2 bg-gradient-primary text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
          >
            <FiPlus />
            Manage Donors
          </Link>
          <Link
            href="/crm/events"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
          >
            <FiPlus />
            Manage Events
          </Link>
          <Link
            href="/crm/causes"
            className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
          >
            <FiPlus />
            Manage Causes
          </Link>
          <Link
            href="/crm/gallery"
            className="inline-flex items-center justify-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
          >
            <FiImage />
            Manage Gallery
          </Link>
        </div>

        {/* Donors with Actual Donations */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-800">Donors with Donations</h2>
            <p className="text-sm text-gray-600 mt-1">List of donors who have made successful donations</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Number of Donations
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Donated
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Last Donation
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {actualDonors.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No donors with donations yet.
                    </td>
                  </tr>
                ) : (
                  actualDonors.map((donor: any) => {
                    // Debug: Log when link is clicked
                    const handleLinkClick = () => {
                      console.log('Clicked donor:', { id: donor.id, name: donor.name, href: `/crm/donors/actual/${donor.id}` })
                    }
                    
                    return (
                      <tr key={donor.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Link
                            href={`/crm/donors/actual/${donor.id}`}
                            onClick={handleLinkClick}
                            className="text-sm font-medium text-primary-600 hover:text-primary-900 hover:underline"
                          >
                            {donor.name || 'N/A'}
                          </Link>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">
                            {donor.email || 'N/A'}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">
                            {donor.phone ? `+91 ${donor.phone}` : 'N/A'}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {donor.donation_count || 0}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-green-600">
                            ₹{typeof donor.total_donated === 'number' 
                              ? donor.total_donated.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                              : parseFloat(String(donor.total_donated || '0')).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {donor.last_donation_date
                            ? new Date(donor.last_donation_date).toLocaleDateString('en-IN', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })
                            : 'N/A'}
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Fundraiser Donors (CRM Tracking) */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-800">Recent Fundraiser Donors</h2>
            <p className="text-sm text-gray-600 mt-1">CRM tracked donors and their follow-up status</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Follow-up Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentDonors.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No donors yet. Add your first donor to get started.
                    </td>
                  </tr>
                ) : (
                  recentDonors.map((fundraiserDonor: any) => (
                    <tr key={fundraiserDonor.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {fundraiserDonor.donor?.name || 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">
                          {fundraiserDonor.donor?.email || 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">
                          {fundraiserDonor.donor?.phone || 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            fundraiserDonor.status === 'donated'
                              ? 'bg-green-100 text-green-800'
                              : fundraiserDonor.status === 'committed'
                              ? 'bg-blue-100 text-blue-800'
                              : fundraiserDonor.status === 'interested'
                              ? 'bg-yellow-100 text-yellow-800'
                              : fundraiserDonor.status === 'declined'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {fundraiserDonor.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {fundraiserDonor.follow_up_date
                          ? new Date(fundraiserDonor.follow_up_date).toLocaleDateString()
                          : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <Link
                          href={`/crm/donors/${fundraiserDonor.id}`}
                          className="text-primary-600 hover:text-primary-900"
                        >
                          View Details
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










