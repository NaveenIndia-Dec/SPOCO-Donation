import type { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://donate.spoco.org'

export const metadata: Metadata = {
  title: 'Education Donation in India | Empower Young Athletes',
  description: 'Make an education donation in India and empower young athletes with training, infrastructure and scholarships. Build future champions.',
  keywords: 'education donation in India, donate for education India, education charity India, support athletes education',
  openGraph: {
    title: 'Education Donation in India | Empower Young Athletes',
    description: 'Make an education donation in India and empower young athletes with training, infrastructure and scholarships. Build future champions.',
    url: `${siteUrl}/join-the-cause/higher-commitment-donors`,
    siteName: 'SPOCO - Sports School Chandargi',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Education Donation in India | Empower Young Athletes',
    description: 'Make an education donation in India and empower young athletes with training, infrastructure and scholarships.',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${siteUrl}/join-the-cause/higher-commitment-donors`,
  },
}

export default function HigherCommitmentDonorsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

