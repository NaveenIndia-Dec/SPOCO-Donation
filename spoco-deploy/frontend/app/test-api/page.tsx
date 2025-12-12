'use client'

import { useState } from 'react'
import axios from 'axios'

export default function TestApiPage() {
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const testEndpoint = async (endpoint: string) => {
    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`)
      setResults({
        status: response.status,
        data: response.data,
        headers: response.headers,
      })
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'Request failed')
      setResults({
        status: err.response?.status || 'Error',
        error: err.response?.data || err.message,
      })
    } finally {
      setLoading(false)
    }
  }

  const endpoints = [
    { path: '/health', name: 'Health Check' },
    { path: '/health/db', name: 'Database Health' },
    { path: '/v1/causes', name: 'Get Causes' },
    { path: '/v1/teams', name: 'Get Teams' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-primary-600">API Testing Page</h1>
          
          <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
            <div className="mb-6">
              <p className="text-gray-700 mb-4">
                <strong>API Base URL:</strong> {process.env.NEXT_PUBLIC_API_URL || 'Not configured'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {endpoints.map((endpoint) => (
                <button
                  key={endpoint.path}
                  onClick={() => testEndpoint(endpoint.path)}
                  disabled={loading}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {endpoint.name}
                </button>
              ))}
            </div>

            {loading && (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                <p className="mt-2 text-gray-600">Loading...</p>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-800 font-semibold">Error:</p>
                <p className="text-red-700">{error}</p>
              </div>
            )}

            {results && (
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Response:</h3>
                <div className="bg-white rounded p-4 overflow-auto max-h-96">
                  <pre className="text-sm">
                    {JSON.stringify(results, null, 2)}
                  </pre>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                <strong>Note:</strong> This page is for testing API endpoints. It should be removed or restricted in production.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

