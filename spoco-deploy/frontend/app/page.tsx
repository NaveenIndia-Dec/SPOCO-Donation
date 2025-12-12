import type { Metadata } from 'next'
import Slider from '@/components/Slider'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import SchoolSection from '@/components/SchoolSection'
import InfrastructureSection from '@/components/InfrastructureSection'
import Events from '@/components/Events'
import Impact from '@/components/Impact'
import Script from 'next/script'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.com'

export const metadata: Metadata = {
  title: 'Sports Scholarships in India | Support Rural Athletes',
  description: 'Help support rural athletes through sports scholarships in India. Donate to training, stadium facilities, equipment, sponsorships and build champions through education & sports.',
  keywords: 'sports scholarships in India, sports school Chandargi, rural athlete support, sports education India',
  openGraph: {
    title: 'Sports Scholarships in India | Support Rural Athletes',
    description: 'Help support rural athletes through sports scholarships in India. Donate to training, stadium facilities, equipment, sponsorships and build champions through education & sports.',
    url: siteUrl,
    siteName: 'SPOCO - Sports School Chandargi',
    images: [
      {
        url: `${siteUrl}/SPOCO Main-Logo.png`,
        width: 1200,
        height: 630,
        alt: 'SPOCO Sports School Chandargi - Sports Scholarships in India',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sports Scholarships in India | Support Rural Athletes',
    description: 'Help support rural athletes through sports scholarships in India. Donate to training, stadium facilities, equipment, and sponsorships.',
    images: [`${siteUrl}/SPOCO Main-Logo.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
}

export default function Home() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'SPOCO - Sports School Chandargi',
    alternateName: 'Sport School Chandargi',
    description: 'A boys residential Sports training School providing sports scholarships in India. Founded in 1984, we offer education and professional sports training for students from 6th to 10th standard (CBSE, Kannada medium) and PUC-1, 2 for Science, Commerce & Arts.',
    url: siteUrl,
    logo: `${siteUrl}/SPOCO Main-Logo.png`,
    foundingDate: '1984',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Chandargi',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'donate@spoco.org',
      telephone: '+91-9370374550',
      contactType: 'Donation and Support',
    },
    sameAs: [
      'https://www.facebook.com/ChandargiSportsSchool',
      'https://x.com/Chandargischool',
      'https://www.instagram.com/chandargi_sports_school/',
      'https://www.youtube.com/@ChandargiSportsSchool',
      'https://spoco.org/',
    ],
    taxID: 'DRL:7171:OF1983',
    nonprofitStatus: 'NonprofitType',
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Sports Scholarships in India | Support Rural Athletes',
    description: 'Help support rural athletes through sports scholarships in India. Donate to training, stadium facilities, equipment, sponsorships and build champions through education & sports.',
    url: siteUrl,
    mainEntity: {
      '@type': 'EducationalOrganization',
      name: 'SPOCO - Sports School Chandargi',
    },
  }

  return (
    <div className="bg-white">
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Slider />
      <Hero />
      <Features />
      <SchoolSection />
      <InfrastructureSection />
      <Events />
      <Impact />
    </div>
  )
}



