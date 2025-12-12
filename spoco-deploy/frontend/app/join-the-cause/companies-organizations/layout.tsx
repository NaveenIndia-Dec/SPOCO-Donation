import type { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://donate.spoco.org'

export const metadata: Metadata = {
  title: 'CSR Partnerships in India | Partner with SPOCO',
  description: 'Partner with SPOCO for CSR partnerships in India and create real social impact through sports, education and infrastructure support. Build brand purpose.',
  keywords: 'CSR partnerships in India, CSR collaborations India, corporate social responsibility, CSR programs India',
  openGraph: {
    title: 'CSR Partnerships in India | Partner with SPOCO',
    description: 'Partner with SPOCO for CSR partnerships in India and create real social impact through sports, education and infrastructure support. Build brand purpose.',
    url: `${siteUrl}/join-the-cause/companies-organizations`,
    siteName: 'SPOCO - Sports School Chandargi',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CSR Partnerships in India | Partner with SPOCO',
    description: 'Partner with SPOCO for CSR partnerships in India and create real social impact through sports, education and infrastructure support. Build brand purpose.',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${siteUrl}/join-the-cause/companies-organizations`,
  },
}

export default function CompaniesOrganizationsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

