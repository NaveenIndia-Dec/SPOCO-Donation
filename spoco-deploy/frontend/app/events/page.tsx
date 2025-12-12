import Link from 'next/link'
import Image from 'next/image'
import { getUpcomingEvents, getSuccessfulEvents } from '@/data/events'

// Helper function to truncate description to 2-3 lines
const truncateDescription = (text: string, maxLength: number = 150) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength).trim() + '...'
}

async function getEventsFromAPI() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://donate.spoco.org/api'
    const response = await fetch(`${apiUrl}/v1/events`, {
      next: { revalidate: 60 }, // Revalidate every 60 seconds
      headers: {
        'Accept': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error('Failed to fetch events')
    }

    const events = await response.json()
    return events || []
  } catch (error) {
    console.error('Error fetching events from API:', error)
    return []
  }
}

export default async function EventsPage() {
  // Try to fetch from API first, fallback to static data
  const apiEvents = await getEventsFromAPI()
  
  let upcomingEvents: any[] = []
  let successfulEvents: any[] = []

  if (apiEvents.length > 0) {
    // Filter API events by type
    const now = new Date()
    upcomingEvents = apiEvents.filter((event: any) => {
      if (event.event_date) {
        const eventDate = new Date(event.event_date)
        return eventDate >= now
      }
      return event.type === 'upcoming' || event.event_type === 'upcoming'
    })
    
    successfulEvents = apiEvents.filter((event: any) => {
      if (event.event_date) {
        const eventDate = new Date(event.event_date)
        return eventDate < now
      }
      return event.type === 'successful' || event.event_type === 'successful'
    })
  } else {
    // Fallback to static data if API fails
    upcomingEvents = getUpcomingEvents()
    successfulEvents = getSuccessfulEvents()
  }

  // Helper to get image URL
  const getImageUrl = (event: any) => {
    if (event.image) {
      // If it's already a full URL, return as is
      if (event.image.startsWith('http')) {
        return event.image
      }
      // If it's a relative path, ensure it starts with /
      return event.image.startsWith('/') ? event.image : `/${event.image}`
    }
    return null
  }

  // Helper to get event slug
  const getEventSlug = (event: any) => {
    if (event.slug) return event.slug
    if (event.id) return event.id.toString()
    return ''
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto mb-12">
          <h1 className="text-4xl font-bold text-center mb-6 text-primary-600">Events & Achievements</h1>
          <div className="prose max-w-none text-center mb-8">
            <p className="text-lg text-gray-700 mb-4">
              At SPOCO, sports are not just extracurricular activities they are the foundation of discipline, confidence, and growth. By promoting both traditional Indian games and global sports, we ensure that our students get the opportunity to explore their potential and shine on bigger platforms.
            </p>
            <p className="text-lg text-gray-700">
              Through events like Atya Patya, Sepak Takraw, Wrestling, and Yoga, we are building a culture of physical fitness, mental strength, and cultural pride. What makes these events even more meaningful is the remarkable success our students have achieved at state, national, and international levels – despite coming from rural backgrounds with limited resources.
            </p>
          </div>
        </div>

        {upcomingEvents.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-semibold mb-8 text-black">Upcoming Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map((event) => {
                const imageUrl = getImageUrl(event)
                const slug = getEventSlug(event)
                return (
                  <Link
                    key={event.id || event.title}
                    href={`/events/${slug}`}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer block"
                  >
                    {imageUrl && (
                      <div className="h-48 bg-gray-200 relative">
                        <Image
                          src={encodeURI(imageUrl)}
                          alt={event.title || 'Event'}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2 text-primary-600">{event.title || 'Untitled Event'}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {truncateDescription(event.description || event.content || '')}
                      </p>
                      {event.event_date && (
                        <p className="text-xs text-gray-500">
                          {new Date(event.event_date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>
        )}

        {successfulEvents.length > 0 && (
          <section>
            <h2 className="text-3xl font-semibold mb-8 text-black">Successful Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {successfulEvents.map((event) => {
                const imageUrl = getImageUrl(event)
                const slug = getEventSlug(event)
                return (
                  <Link
                    key={event.id || event.title}
                    href={`/events/${slug}`}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer block"
                  >
                    {imageUrl && (
                      <div className="h-48 bg-gray-200 relative">
                        <Image
                          src={encodeURI(imageUrl)}
                          alt={event.title || 'Event'}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2 text-primary-600">{event.title || 'Untitled Event'}</h3>
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {truncateDescription(event.description || event.content || '')}
                      </p>
                      {event.event_date && (
                        <p className="text-xs text-gray-500">
                          {new Date(event.event_date).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
