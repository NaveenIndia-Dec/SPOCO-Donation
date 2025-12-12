'use client'

import Link from 'next/link'

interface UrgentCausesBannerProps {
  causes: any[]
}

export default function UrgentCausesBanner({ causes }: UrgentCausesBannerProps) {
  // Filter out null/undefined causes and get the first urgent cause
  const urgentCause = causes && Array.isArray(causes) && causes.length > 0 
    ? causes.find((cause: any) => cause && cause.is_urgent) || causes[0]
    : null

  if (!urgentCause || !urgentCause.name) {
    return null
  }

  // Determine the link - use slug if available, otherwise id, otherwise /donate
  const causeLink = urgentCause.slug 
    ? `/causes/${urgentCause.slug}`
    : urgentCause.id 
    ? `/causes/${urgentCause.id}`
    : '/donate'

  // Format deadline text if available
  const deadlineText = urgentCause.deadline
    ? `Deadline: ${new Date(urgentCause.deadline).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })}`
    : null

  return (
    <div className="bg-primary-600 text-white py-3 px-4">
      <div className="container mx-auto flex items-center justify-between flex-wrap gap-2">
        <div className="flex-1 min-w-0">
          <Link
            href={causeLink}
            className="hover:underline truncate block"
          >
            <span className="font-semibold">Urgent:</span> {urgentCause.name}
            {deadlineText && ` - ${deadlineText}`}
          </Link>
        </div>
        <Link
          href={causeLink}
          className="bg-white text-primary-600 px-4 py-1 rounded-full text-sm font-semibold hover:bg-gray-100 transition whitespace-nowrap"
        >
          Donate Now
        </Link>
      </div>
    </div>
  )
}



