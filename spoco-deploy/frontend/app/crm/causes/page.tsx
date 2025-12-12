'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { FiArrowLeft, FiPlus, FiEdit, FiTrash2 } from 'react-icons/fi'

export default function CrmCausesPage() {
  const router = useRouter()
  const [causes, setCauses] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingCause, setEditingCause] = useState<any>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    goal_amount: '',
    current_amount: '',
    supports_recurring: false,
    is_active: true,
    is_urgent: false,
    deadline: '',
    image: '',
  })

  useEffect(() => {
    const token = localStorage.getItem('crm_token')
    if (!token) {
      router.push('/crm/login')
      return
    }
    fetchCauses()
  }, [router])

  const fetchCauses = async () => {
    const token = localStorage.getItem('crm_token')

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/causes`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.status === 401) {
        router.push('/crm/login')
        return
      }

      const data = await response.json()
      setCauses(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching causes:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('crm_token')

    try {
      const url = editingCause
        ? `${process.env.NEXT_PUBLIC_API_URL}/admin/causes/${editingCause.id}`
        : `${process.env.NEXT_PUBLIC_API_URL}/admin/causes`

      const method = editingCause ? 'PUT' : 'POST'

      const submitData = {
        ...formData,
        goal_amount: formData.goal_amount ? parseFloat(formData.goal_amount) : 0,
        current_amount: formData.current_amount ? parseFloat(formData.current_amount) : 0,
        deadline: formData.deadline || null,
      }

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(submitData),
      })

      if (response.ok) {
        setShowAddForm(false)
        setEditingCause(null)
        setFormData({
          name: '',
          description: '',
          goal_amount: '',
          current_amount: '',
          supports_recurring: false,
          is_active: true,
          is_urgent: false,
          deadline: '',
          image: '',
        })
        fetchCauses()
      } else {
        const errorData = await response.json()
        alert(errorData.message || 'Failed to save cause')
      }
    } catch (error) {
      console.error('Error saving cause:', error)
      alert('Failed to save cause. Please try again.')
    }
  }

  const handleEdit = (cause: any) => {
    setEditingCause(cause)
    setFormData({
      name: cause.name || '',
      description: cause.description || '',
      goal_amount: cause.goal_amount ? cause.goal_amount.toString() : '',
      current_amount: cause.current_amount ? cause.current_amount.toString() : '',
      supports_recurring: cause.supports_recurring || false,
      is_active: cause.is_active !== undefined ? cause.is_active : true,
      is_urgent: cause.is_urgent || false,
      deadline: cause.deadline ? cause.deadline.split('T')[0] : '',
      image: cause.image || '',
    })
    setShowAddForm(true)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this cause?')) {
      return
    }

    const token = localStorage.getItem('crm_token')

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/causes/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        fetchCauses()
      } else {
        alert('Failed to delete cause')
      }
    } catch (error) {
      console.error('Error deleting cause:', error)
      alert('Failed to delete cause. Please try again.')
    }
  }

  const handleCancel = () => {
    setShowAddForm(false)
    setEditingCause(null)
    setFormData({
      name: '',
      description: '',
      goal_amount: '',
      current_amount: '',
      supports_recurring: false,
      is_active: true,
      is_urgent: false,
      deadline: '',
      image: '',
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>Loading causes...</p>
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
          <h1 className="text-3xl font-bold text-gray-800">Cause Management</h1>
          <button
            onClick={() => {
              setEditingCause(null)
              setShowAddForm(!showAddForm)
            }}
            className="inline-flex items-center gap-2 bg-gradient-primary text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
          >
            <FiPlus />
            {showAddForm ? 'Cancel' : 'Add New Cause'}
          </button>
        </div>

        {showAddForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">
              {editingCause ? 'Edit Cause' : 'Add New Cause'}
            </h2>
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
                    Goal Amount
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.goal_amount}
                    onChange={(e) => setFormData({ ...formData, goal_amount: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Amount
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.current_amount}
                    onChange={(e) => setFormData({ ...formData, current_amount: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Deadline
                  </label>
                  <input
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Image URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                    placeholder="/Causes/Media/cause-image.jpg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  rows={4}
                />
              </div>
              <div className="flex items-center gap-6">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.supports_recurring}
                    onChange={(e) => setFormData({ ...formData, supports_recurring: e.target.checked })}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm font-medium text-gray-700">Supports Recurring Donations</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.is_urgent}
                    onChange={(e) => setFormData({ ...formData, is_urgent: e.target.checked })}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm font-medium text-gray-700">Urgent Cause</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm font-medium text-gray-700">Active</span>
                </label>
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-gradient-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition"
                >
                  {editingCause ? 'Update Cause' : 'Add Cause'}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Goal</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Current</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Progress</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {causes.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No causes found. Add your first cause to get started.
                    </td>
                  </tr>
                ) : (
                  causes.map((cause: any) => {
                    const progress = cause.goal_amount > 0
                      ? Math.min((cause.current_amount / cause.goal_amount) * 100, 100)
                      : 0

                    return (
                      <tr key={cause.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {cause.name}
                          {cause.is_urgent && (
                            <span className="ml-2 px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                              Urgent
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          ₹{cause.goal_amount ? parseFloat(cause.goal_amount).toLocaleString('en-IN') : '0'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          ₹{cause.current_amount ? parseFloat(cause.current_amount).toLocaleString('en-IN') : '0'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-primary-600 h-2 rounded-full"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500 mt-1">{progress.toFixed(1)}%</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            cause.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {cause.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <button
                            onClick={() => handleEdit(cause)}
                            className="text-primary-600 hover:text-primary-900 inline-flex items-center gap-1"
                          >
                            <FiEdit />
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(cause.id)}
                            className="text-red-600 hover:text-red-900 inline-flex items-center gap-1"
                          >
                            <FiTrash2 />
                            Delete
                          </button>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}




