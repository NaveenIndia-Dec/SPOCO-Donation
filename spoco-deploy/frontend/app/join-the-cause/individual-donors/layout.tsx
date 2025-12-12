import type { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://donate.spoco.org'

export const metadata: Metadata = {
  title: 'Sponsor a Child in India | Empower Education & Sports',
  description: 'Sponsor a child in India and transform their future through education and sports. Support rural athletes with training, essentials and opportunities.',
  keywords: 'sponsor a child in India, child sponsorship India, support rural athletes, sponsor student India',
  openGraph: {
    title: 'Sponsor a Child in India | Empower Education & Sports',
    description: 'Sponsor a child in India and transform their future through education and sports. Support rural athletes with training, essentials and opportunities.',
    url: `${siteUrl}/join-the-cause/individual-donors`,
    siteName: 'SPOCO - Sports School Chandargi',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sponsor a Child in India | Empower Education & Sports',
    description: 'Sponsor a child in India and help transform their future through education and sports.',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${siteUrl}/join-the-cause/individual-donors`,
  },
}

export default function IndividualDonorsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

