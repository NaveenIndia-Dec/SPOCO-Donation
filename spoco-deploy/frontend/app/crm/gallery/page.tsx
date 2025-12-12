'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { FiArrowLeft, FiPlus, FiEdit, FiTrash2, FiImage, FiX } from 'react-icons/fi'

export default function CrmGalleryPage() {
  const router = useRouter()
  const [galleries, setGalleries] = useState<any[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddForm, setShowAddForm] = useState(false)
  const [showCategoryForm, setShowCategoryForm] = useState(false)
  const [editingGallery, setEditingGallery] = useState<any>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    gallery_category_id: '',
    title: '',
    description: '',
    display_order: 0,
    is_active: true,
  })
  const [categoryFormData, setCategoryFormData] = useState({
    name: '',
    description: '',
    display_order: 0,
    is_active: true,
  })

  useEffect(() => {
    const token = localStorage.getItem('crm_token')
    if (!token) {
      router.push('/crm/login')
      return
    }
    fetchCategories()
    fetchGalleries()
  }, [router])

  const fetchCategories = async () => {
    const token = localStorage.getItem('crm_token')

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/gallery/categories`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.status === 401) {
        router.push('/crm/login')
        return
      }

      if (!response.ok) {
        const errorText = await response.text()
        console.error('Failed to fetch categories:', response.status, errorText)
        alert(`Failed to load categories: ${response.status} ${response.statusText}`)
        return
      }

      const data = await response.json()
      console.log('Categories loaded:', data) // Debug log
      setCategories(Array.isArray(data) ? data : [])
      
      if (!Array.isArray(data) || data.length === 0) {
        console.log('No categories found. Please create a category first.')
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
      alert('Failed to load categories. Please check your connection and try again.')
    }
  }

  const fetchGalleries = async () => {
    const token = localStorage.getItem('crm_token')

    try {
      const url = selectedCategory !== 'all'
        ? `${process.env.NEXT_PUBLIC_API_URL}/admin/gallery?category_id=${selectedCategory}`
        : `${process.env.NEXT_PUBLIC_API_URL}/admin/gallery`
      
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.status === 401) {
        router.push('/crm/login')
        return
      }

      const data = await response.json()
      setGalleries(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching galleries:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!loading) {
      fetchGalleries()
    }
  }, [selectedCategory])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('crm_token')

    if (!formData.gallery_category_id) {
      alert('Please select a gallery category')
      return
    }

    if (!editingGallery && !selectedFile) {
      alert('Please select an image file')
      return
    }

    try {
      const url = editingGallery
        ? `${process.env.NEXT_PUBLIC_API_URL}/admin/gallery/${editingGallery.id}`
        : `${process.env.NEXT_PUBLIC_API_URL}/admin/gallery`

      const method = editingGallery ? 'PUT' : 'POST'

      // Create FormData for file upload
      const formDataToSend = new FormData()
      formDataToSend.append('gallery_category_id', formData.gallery_category_id)
      if (selectedFile) {
        formDataToSend.append('image', selectedFile)
      }
      if (formData.title) {
        formDataToSend.append('title', formData.title)
      }
      if (formData.description) {
        formDataToSend.append('description', formData.description)
      }
      formDataToSend.append('display_order', formData.display_order.toString())
      formDataToSend.append('is_active', formData.is_active ? '1' : '0')

      const response = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          // Don't set Content-Type, browser will set it with boundary for FormData
        },
        body: formDataToSend,
      })

      if (response.ok) {
        setShowAddForm(false)
        setEditingGallery(null)
        setSelectedFile(null)
        setImagePreview(null)
        setFormData({
          gallery_category_id: '',
          title: '',
          description: '',
          display_order: 0,
          is_active: true,
        })
        fetchGalleries()
      } else {
        const errorData = await response.json()
        alert(errorData.message || 'Failed to save gallery image')
      }
    } catch (error) {
      console.error('Error saving gallery:', error)
      alert('Failed to save gallery image. Please try again.')
    }
  }

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const token = localStorage.getItem('crm_token')

    if (!categoryFormData.name) {
      alert('Please provide a category name')
      return
    }

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/gallery/categories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(categoryFormData),
      })

      if (response.ok) {
        setShowCategoryForm(false)
        setCategoryFormData({
          name: '',
          description: '',
          display_order: 0,
          is_active: true,
        })
        fetchCategories()
      } else {
        const errorData = await response.json()
        alert(errorData.message || 'Failed to create category')
      }
    } catch (error) {
      console.error('Error creating category:', error)
      alert('Failed to create category. Please try again.')
    }
  }

  const handleEdit = (gallery: any) => {
    setEditingGallery(gallery)
    setSelectedFile(null)
    setImagePreview(gallery.image_path || null)
    setFormData({
      gallery_category_id: String(gallery.gallery_category_id),
      title: gallery.title || '',
      description: gallery.description || '',
      display_order: gallery.display_order || 0,
      is_active: gallery.is_active !== undefined ? gallery.is_active : true,
    })
    setShowAddForm(true)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this gallery image?')) {
      return
    }

    const token = localStorage.getItem('crm_token')

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/gallery/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        fetchGalleries()
      } else {
        alert('Failed to delete gallery image')
      }
    } catch (error) {
      console.error('Error deleting gallery:', error)
      alert('Failed to delete gallery image. Please try again.')
    }
  }

  const handleCancel = () => {
    setShowAddForm(false)
    setEditingGallery(null)
    setSelectedFile(null)
    setImagePreview(null)
    setFormData({
      gallery_category_id: '',
      title: '',
      description: '',
      display_order: 0,
      is_active: true,
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      // Create preview URL
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    } else {
      // If no file selected and editing, show existing image
      if (editingGallery && editingGallery.image_path) {
        setImagePreview(editingGallery.image_path)
        setSelectedFile(null)
      } else {
        setImagePreview(null)
        setSelectedFile(null)
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>Loading gallery...</p>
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
          <h1 className="text-3xl font-bold text-gray-800">Gallery Management</h1>
          <div className="flex gap-4">
            <button
              onClick={() => {
                setShowCategoryForm(true)
              }}
              className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
            >
              <FiPlus />
              Add Category
            </button>
            <button
              onClick={() => {
                if (showAddForm) {
                  handleCancel()
                } else {
                  setEditingGallery(null)
                  setSelectedFile(null)
                  setImagePreview(null)
                  setFormData({
                    gallery_category_id: '',
                    title: '',
                    description: '',
                    display_order: 0,
                    is_active: true,
                  })
                  setShowAddForm(true)
                }
              }}
              className="inline-flex items-center gap-2 bg-gradient-primary text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
            >
              <FiPlus />
              {showAddForm ? 'Cancel' : 'Add Image'}
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
          >
            <option value="all">All Categories</option>
            {categories.length === 0 ? (
              <option value="none" disabled>No categories available</option>
            ) : (
              categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))
            )}
          </select>
          {categories.length === 0 && (
            <p className="mt-2 text-sm text-gray-600">
              No categories found. Create your first category to get started.
            </p>
          )}
        </div>

        {/* Add Category Form */}
        {showCategoryForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Add New Gallery Category</h2>
              <button
                onClick={() => {
                  setShowCategoryForm(false)
                  setCategoryFormData({
                    name: '',
                    description: '',
                    display_order: 0,
                    is_active: true,
                  })
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                <FiX size={24} />
              </button>
            </div>
            <form onSubmit={handleCategorySubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={categoryFormData.name}
                    onChange={(e) => setCategoryFormData({ ...categoryFormData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                    placeholder="e.g., Cycling Gallery"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={categoryFormData.display_order}
                    onChange={(e) => setCategoryFormData({ ...categoryFormData, display_order: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description (Optional)
                </label>
                <textarea
                  value={categoryFormData.description}
                  onChange={(e) => setCategoryFormData({ ...categoryFormData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  rows={3}
                  placeholder="Brief description of this gallery category"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={categoryFormData.is_active}
                    onChange={(e) => setCategoryFormData({ ...categoryFormData, is_active: e.target.checked })}
                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm font-medium text-gray-700">Active</span>
                </label>
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-green-600 text-white px-6 py-2 rounded-lg hover:opacity-90 transition"
                >
                  Create Category
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowCategoryForm(false)
                    setCategoryFormData({
                      name: '',
                      description: '',
                      display_order: 0,
                      is_active: true,
                    })
                  }}
                  className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Add/Edit Gallery Form */}
        {showAddForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">
              {editingGallery ? 'Edit Gallery Image' : 'Add New Gallery Image'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gallery Category *
                  </label>
                  <select
                    required
                    value={formData.gallery_category_id}
                    onChange={(e) => setFormData({ ...formData, gallery_category_id: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  >
                    <option value="">
                      {categories.length === 0 ? 'No categories - Create one first' : 'Select Category'}
                    </option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  {categories.length === 0 && (
                    <p className="mt-1 text-sm text-orange-600">
                      No categories found. Please create a category using the &quot;Add Category&quot; button first.
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={formData.display_order}
                    onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Image {!editingGallery && '*'}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
                />
                <p className="mt-1 text-sm text-gray-500">
                  {editingGallery 
                    ? 'Leave empty to keep current image, or select a new image to replace it'
                    : 'Select an image file (JPEG, PNG, GIF, WebP - Max 10MB)'}
                </p>
                {(imagePreview || selectedFile) && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
                    <div className="relative w-full max-w-md h-64 border border-gray-300 rounded-lg overflow-hidden bg-gray-100">
                      <Image
                        src={imagePreview || (selectedFile ? URL.createObjectURL(selectedFile) : '')}
                        alt="Preview"
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, 400px"
                      />
                    </div>
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  placeholder="Short title for the image"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description (One line)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 text-gray-900 bg-white"
                  rows={2}
                  placeholder="Brief one-line description"
                />
              </div>
              <div className="flex items-center gap-4">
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
                  {editingGallery ? 'Update Image' : 'Add Image'}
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

        {/* Gallery Grid */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {galleries.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              No gallery images found. Add your first image to get started.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
              {galleries.map((gallery: any) => (
                <div
                  key={gallery.id}
                  className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
                >
                  <div className="relative aspect-square bg-gray-100">
                    {gallery.image_path ? (
                      <Image
                        src={encodeURI(gallery.image_path)}
                        alt={gallery.title || 'Gallery image'}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <FiImage className="text-4xl text-gray-400" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-semibold text-gray-800 mb-1 line-clamp-2">
                      {gallery.title || 'Untitled'}
                    </p>
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                      {gallery.description || 'No description'}
                    </p>
                    <p className="text-xs text-gray-500 mb-3">
                      Category: {gallery.category?.name || 'N/A'}
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(gallery)}
                        className="flex-1 inline-flex items-center justify-center gap-1 text-sm text-primary-600 hover:text-primary-900 py-1 px-2 border border-primary-600 rounded hover:bg-primary-50 transition"
                      >
                        <FiEdit />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(gallery.id)}
                        className="flex-1 inline-flex items-center justify-center gap-1 text-sm text-red-600 hover:text-red-900 py-1 px-2 border border-red-600 rounded hover:bg-red-50 transition"
                      >
                        <FiTrash2 />
                        Delete
                      </button>
                    </div>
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


