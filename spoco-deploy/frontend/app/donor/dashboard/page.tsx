'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { FiDownload, FiLogOut, FiUser, FiCalendar } from 'react-icons/fi'

interface Donor {
  id: number
  name: string
  email: string
  phone: string | null
  donations?: Donation[]
}

interface Donation {
  id: number
  transaction_id: string
  amount: number
  status: string
  payment_method: string
  purpose: string | null
  created_at: string
  cause: { name: string } | null
  team: { name: string } | null
}

export default function DonorDashboardPage() {
  const router = useRouter()
  const [donor, setDonor] = useState<Donor | null>(null)
  const [donations, setDonations] = useState<Donation[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'profile' | 'donations'>('donations')
  const [showPasswordForm, setShowPasswordForm] = useState(false)
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null)
  const [changingPassword, setChangingPassword] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('donor_token')
    if (!token) {
      router.push('/donor/login')
      return
    }
    fetchDashboardData()
  }, [router])

  const fetchDashboardData = async () => {
    const token = localStorage.getItem('donor_token')
    if (!token) return

    try {
      const [profileRes, donationsRes] = await Promise.all([
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/v1/donor/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get(`${process.env.NEXT_PUBLIC_API_URL}/v1/donor/donations`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ])

      setDonor(profileRes.data.donor)
      setDonations(donationsRes.data.donations)
    } catch (err: any) {
      if (err.response?.status === 401) {
        localStorage.removeItem('donor_token')
        localStorage.removeItem('donor')
        router.push('/donor/login')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    const token = localStorage.getItem('donor_token')
    if (token) {
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}/v1/donor/logout`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        )
      } catch (err) {
        // Ignore errors on logout
      }
    }
    localStorage.removeItem('donor_token')
    localStorage.removeItem('donor')
    router.push('/donor/login')
  }

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordError(null)
    setPasswordSuccess(null)

    // Validation
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      setPasswordError('All fields are required.')
      return
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long.')
      return
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('New password and confirm password do not match.')
      return
    }

    if (passwordData.currentPassword === passwordData.newPassword) {
      setPasswordError('New password must be different from current password.')
      return
    }

    const token = localStorage.getItem('donor_token')
    if (!token) {
      setPasswordError('You must be logged in to change your password.')
      return
    }

    setChangingPassword(true)

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/v1/donor/change-password`,
        {
          current_password: passwordData.currentPassword,
          new_password: passwordData.newPassword,
          new_password_confirmation: passwordData.confirmPassword,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (response.data.success) {
        setPasswordSuccess('Password changed successfully!')
        setPasswordData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        })
        setShowPasswordForm(false)
        // Clear success message after 5 seconds
        setTimeout(() => setPasswordSuccess(null), 5000)
      }
    } catch (err: any) {
      setPasswordError(
        err.response?.data?.message || 'Failed to change password. Please try again.'
      )
    } finally {
      setChangingPassword(false)
    }
  }

  const handleDownloadReceipt = async (donationId: number) => {
    const token = localStorage.getItem('donor_token')
    if (!token) return

    // Find the donation to check its status
    const donation = donations.find(d => d.id === donationId)
    if (donation && donation.status !== 'completed') {
      alert('Receipt is available only for completed donations. Please wait for your payment to be confirmed.')
      return
    }

    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/v1/donor/donations/${donationId}/receipt`,
        { headers: { Authorization: `Bearer ${token}` } }
      )

      if (response.data.success) {
        const receipt = response.data.receipt
        const receiptContent = generateReceiptHTML(receipt)
        downloadReceiptPDF(receiptContent, receipt.receipt_number)
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to download receipt')
    }
  }

  const generateReceiptHTML = (receipt: any) => {
    return `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Receipt - ${receipt.receipt_number}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
          .header { text-align: center; margin-bottom: 30px; }
          .logo { max-width: 200px; height: auto; margin-bottom: 20px; }
          .school-name { font-size: 24px; font-weight: bold; color: #f97316; margin: 10px 0; }
          .receipt-title { font-size: 20px; margin: 10px 0; }
          .receipt-details { margin: 30px 0; }
          .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
          .footer { margin-top: 40px; text-align: center; color: #666; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="header">
          <img src="${window.location.origin}/SPOCO Main-Logo.png" alt="SPOCO Logo" class="logo" onerror="this.style.display='none'">
          <div class="school-name">SPOCO - Sports School Chandargi</div>
          <div class="school-name" style="font-size: 18px; color: #333;">Sports Promotion and Development Co-operative Ltd</div>
          <div class="receipt-title">Donation Receipt</div>
          <p>Receipt No: ${receipt.receipt_number}</p>
        </div>
        <div class="receipt-details">
          <div class="detail-row">
            <strong>Date:</strong>
            <span>${receipt.date}</span>
          </div>
          <div class="detail-row">
            <strong>Donor Name:</strong>
            <span>${receipt.donor.name}</span>
          </div>
          <div class="detail-row">
            <strong>Email:</strong>
            <span>${receipt.donor.email}</span>
          </div>
          <div class="detail-row">
            <strong>Transaction ID:</strong>
            <span>${receipt.donation.transaction_id}</span>
          </div>
          <div class="detail-row">
            <strong>Amount:</strong>
            <span>₹${receipt.donation.amount.toLocaleString('en-IN')}</span>
          </div>
          <div class="detail-row">
            <strong>Payment Method:</strong>
            <span>${receipt.donation.payment_method === 'payu' ? 'Online Payment' : 'Bank Transfer'}</span>
          </div>
          ${receipt.donation.cause ? `
          <div class="detail-row">
            <strong>Cause:</strong>
            <span>${receipt.donation.cause.name}</span>
          </div>
          ` : ''}
          ${receipt.donation.team ? `
          <div class="detail-row">
            <strong>Team:</strong>
            <span>${receipt.donation.team.name}</span>
          </div>
          ` : ''}
        </div>
        <div class="footer">
          <p>Thank you for your generous contribution!</p>
          <p><strong>SPOCO - Sports School Chandargi</strong></p>
          <p>Sports Promotion and Development Co-operative Ltd</p>
          <p>Registration No: DRL:7171:OF1983</p>
          <p style="margin-top: 10px;">CSR1 | 12A | 80G</p>
        </div>
      </body>
      </html>
    `
  }

  const downloadReceiptPDF = (html: string, filename: string) => {
    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${filename}.html`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!donor) {
    return null
  }

  // Calculate total donated - ensure amounts are parsed as numbers
  const totalDonated = donations
    .filter(d => d.status === 'completed')
    .reduce((sum, d) => {
      // Ensure amount is a number, not a string
      const amount = typeof d.amount === 'string' ? parseFloat(d.amount) || 0 : d.amount
      return sum + (isNaN(amount) ? 0 : amount)
    }, 0)

  const completedDonations = donations.filter(d => d.status === 'completed').length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-primary-600">Donor Dashboard</h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition"
            >
              <FiLogOut />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Donated</p>
                <p className="text-2xl font-bold text-primary-600">
                  ₹{totalDonated.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="w-8 h-8 flex items-center justify-center text-2xl font-bold text-primary-600">₹</div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Donations</p>
                <p className="text-2xl font-bold text-primary-600">{completedDonations}</p>
              </div>
              <FiCalendar className="w-8 h-8 text-primary-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Completed</p>
                <p className="text-2xl font-bold text-green-600">{completedDonations}</p>
              </div>
              <FiUser className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('donations')}
                className={`px-6 py-4 font-semibold border-b-2 transition ${
                  activeTab === 'donations'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                My Donations
              </button>
              <button
                onClick={() => setActiveTab('profile')}
                className={`px-6 py-4 font-semibold border-b-2 transition ${
                  activeTab === 'profile'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-800'
                }`}
              >
                My Profile
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'donations' && (
              <div>
                <h2 className="text-2xl font-bold mb-6 text-gray-800">My Donations</h2>
                {donations.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-600 mb-4">No donations found</p>
                    <Link
                      href="/donate"
                      className="text-primary-600 hover:text-primary-700 font-semibold"
                    >
                      Make a Donation
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {donations.map((donation) => (
                      <div
                        key={donation.id}
                        className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition"
                      >
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-4 mb-2">
                              <h3 className="text-lg font-semibold text-gray-800">
                                ₹{typeof donation.amount === 'number' 
                                  ? donation.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                                  : parseFloat(donation.amount || '0').toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                              </h3>
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  donation.status === 'completed'
                                    ? 'bg-green-100 text-green-700'
                                    : donation.status === 'pending'
                                    ? 'bg-yellow-100 text-yellow-700'
                                    : 'bg-red-100 text-red-700'
                                }`}
                              >
                                {donation.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 mb-1">
                              Transaction ID: {donation.transaction_id}
                            </p>
                            <p className="text-sm text-gray-600 mb-1">
                              Date: {new Date(donation.created_at).toLocaleDateString('en-IN', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                              })}
                            </p>
                            <p className="text-sm text-gray-600 mb-1">
                              Method: {donation.payment_method === 'payu' ? 'Online Payment' : 'Bank Transfer'}
                            </p>
                            {donation.cause && (
                              <p className="text-sm text-gray-600">Cause: {donation.cause.name}</p>
                            )}
                            {donation.team && (
                              <p className="text-sm text-gray-600">Team: {donation.team.name}</p>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleDownloadReceipt(donation.id)}
                              disabled={donation.status !== 'completed'}
                              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                                donation.status === 'completed'
                                  ? 'bg-primary-600 text-white hover:bg-primary-700 cursor-pointer'
                                  : 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-60'
                              }`}
                              title={
                                donation.status !== 'completed'
                                  ? 'Receipt available only for completed donations'
                                  : 'Download receipt'
                              }
                            >
                              <FiDownload />
                              Receipt
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'profile' && (
              <div>
                <h2 className="text-2xl font-bold mb-6 text-gray-800">My Profile</h2>
                <div className="bg-gray-50 rounded-lg p-6 space-y-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Full Name</p>
                    <p className="font-semibold text-gray-800">{donor.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Email Address</p>
                    <p className="font-semibold text-gray-800">{donor.email}</p>
                  </div>
                  {donor.phone && (
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                      <p className="font-semibold text-gray-800">{donor.phone}</p>
                    </div>
                  )}
                </div>

                {/* Password Change Section */}
                <div className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-800">Change Password</h3>
                    {!showPasswordForm && (
                      <button
                        onClick={() => {
                          setShowPasswordForm(true)
                          setPasswordError(null)
                          setPasswordSuccess(null)
                        }}
                        className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition"
                      >
                        Change Password
                      </button>
                    )}
                  </div>

                  {passwordSuccess && (
                    <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-green-800">{passwordSuccess}</p>
                    </div>
                  )}

                  {showPasswordForm && (
                    <form onSubmit={handlePasswordChange} className="space-y-4">
                      {passwordError && (
                        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-red-800">{passwordError}</p>
                        </div>
                      )}

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Current Password
                        </label>
                        <input
                          type="password"
                          value={passwordData.currentPassword}
                          onChange={(e) =>
                            setPasswordData({ ...passwordData, currentPassword: e.target.value })
                          }
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          New Password
                        </label>
                        <input
                          type="password"
                          value={passwordData.newPassword}
                          onChange={(e) =>
                            setPasswordData({ ...passwordData, newPassword: e.target.value })
                          }
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          required
                          minLength={8}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Must be at least 8 characters long
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Confirm New Password
                        </label>
                        <input
                          type="password"
                          value={passwordData.confirmPassword}
                          onChange={(e) =>
                            setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                          }
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          required
                          minLength={8}
                        />
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="submit"
                          disabled={changingPassword}
                          className={`px-6 py-2 rounded-lg font-semibold transition ${
                            changingPassword
                              ? 'bg-gray-400 cursor-not-allowed'
                              : 'bg-primary-600 hover:bg-primary-700'
                          } text-white`}
                        >
                          {changingPassword ? 'Changing...' : 'Change Password'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowPasswordForm(false)
                            setPasswordData({
                              currentPassword: '',
                              newPassword: '',
                              confirmPassword: '',
                            })
                            setPasswordError(null)
                            setPasswordSuccess(null)
                          }}
                          className="px-6 py-2 rounded-lg font-semibold bg-gray-200 hover:bg-gray-300 text-gray-800 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

