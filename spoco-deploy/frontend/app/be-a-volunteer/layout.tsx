import type { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://donate.spoco.org'

export const metadata: Metadata = {
  title: 'Sports Volunteer Opportunities in India | SPOCO',
  description: 'Support young athletes through sports volunteer opportunities in India. Help with events, training support and community programs at SPOCO Sports School.',
  keywords: 'sports volunteer opportunities in India, volunteer for sports events India, support young athletes India, sports event volunteering opportunities',
  openGraph: {
    title: 'Sports Volunteer Opportunities in India | SPOCO',
    description: 'Support young athletes through sports volunteer opportunities in India. Help with events, training support and community programs at SPOCO Sports School.',
    url: `${siteUrl}/be-a-volunteer`,
    siteName: 'SPOCO - Sports School Chandargi',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sports Volunteer Opportunities in India | SPOCO',
    description: 'Support young athletes through sports volunteer opportunities in India. Help with events, training support and community programs at SPOCO Sports School.',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${siteUrl}/be-a-volunteer`,
  },
}

export default function BeAVolunteerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

