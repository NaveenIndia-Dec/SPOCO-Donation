'use client'

import Link from 'next/link'
import Image from 'next/image'
import { getSuccessfulEvents } from '@/data/events'

// Helper function to truncate description to 2 lines
const truncateDescription = (text: string, maxLength: number = 100) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength).trim() + '...'
}

export default function Events() {
  const events = getSuccessfulEvents().slice(0, 3)

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-orange-600">
          Successful Events
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Celebrating our achievements and milestones
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event) => (
            <Link
              key={event.id}
              href={`/events/${event.slug}`}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer block"
            >
              {event.image && (
                <div className="h-48 bg-gray-200 relative">
                  <Image
                    src={encodeURI(event.image)}
                    alt={event.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              )}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 text-gray-900">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {truncateDescription(event.description || event.content, 100)}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/events"
            className="text-primary-600 font-semibold hover:underline"
          >
            Explore More Events →
          </Link>
        </div>
      </div>
    </section>
  )
}



