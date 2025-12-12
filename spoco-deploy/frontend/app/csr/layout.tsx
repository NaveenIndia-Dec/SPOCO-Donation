import type { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://donate.spoco.org'

export const metadata: Metadata = {
  title: 'CSR Funding in India | Partner for Sports & Education',
  description: 'Support students and athletes through CSR funding in India. Partner with SPOCO to build opportunities and enable real community transformation.',
  keywords: 'CSR funding in India, CSR funding, corporate social responsibility India, CSR programs India',
  openGraph: {
    title: 'CSR Funding in India | Partner for Sports & Education',
    description: 'Support students and athletes through CSR funding in India. Partner with SPOCO to build opportunities and enable real community transformation.',
    url: `${siteUrl}/csr`,
    siteName: 'SPOCO - Sports School Chandargi',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CSR Funding in India | Partner for Sports & Education',
    description: 'Support students and athletes through CSR funding in India. Partner with SPOCO to build opportunities and enable real community transformation.',
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: `${siteUrl}/csr`,
  },
}

export default function CSRLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

