'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import { FiX } from 'react-icons/fi'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://donate.spoco.org'

interface DonorOption {
  image: string
  title: string
  description: string
  content?: string
}

const hniDonorOptions: DonorOption[] = [
  {
    image: '/Join the cause/Higher Commitment Donors/Media/Sponsor a Sports Team.png',
    title: 'Sponsor a Sports Team',
    description: '&quot;Equip a Team. Ignite Their Confidence.&quot;',
    content: 'Your sponsorship provides an entire school team with complete match kits, safe gear, regular coaching sessions, and participation in inter-school competitions. You help them train fearlessly, play proudly, and discover the discipline and teamwork that sports instill for life.',
  },
  {
    image: '/Join the cause/Higher Commitment Donors/Media/Fund Infrastructure.png',
    title: 'Fund Infrastructure',
    description: '&quot;Help Us Build What They Deserve&quot;',
    content: 'From repairing classrooms to upgrading playgrounds and improving sanitation, your support directly improves the environment our children learn and grow in. Every brick, bench, and boundary you help build becomes a step toward a better, safer future.',
  },
  {
    image: '/Join the cause/Higher Commitment Donors/Media/Create Named Scholarships.png',
    title: 'Create Named Scholarships',
    description: '&quot;Sponsor a Future, Leave a Legacy&quot;',
    content: 'Set up a scholarship or athlete sponsorship in your name and directly support education, training, nutrition, travel, or tournament needs. Your personal legacy becomes the reason a young sportsperson gets a real chance at success.',
  },
  {
    image: '/Join the cause/Higher Commitment Donors/Media/Support Holistic Growth.png',
    title: 'Support Holistic Growth',
    description: '&quot;Give Them the Strength to Grow Completely&quot;',
    content: 'Help us provide daily nutrition, guided mentorship, mindset coaching, and skill-building programs. With your support, children receive the full circle of care that shapes champions, not just players.',
  },
]

export default function HigherCommitmentDonorsPage() {
  const [selectedOption, setSelectedOption] = useState<DonorOption | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = (option: DonorOption) => {
    setSelectedOption(option)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedOption(null)
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Education Donation in India | Empower Young Athletes',
    description: 'Make an education donation in India and empower young athletes with training, infrastructure and scholarships. Build future champions.',
    url: `${siteUrl}/join-the-cause/higher-commitment-donors`,
    mainEntity: {
      '@type': 'EducationalOrganization',
      name: 'SPOCO - Sports School Chandargi',
    },
    publisher: {
      '@type': 'EducationalOrganization',
      name: 'SPOCO - Sports School Chandargi',
      url: siteUrl,
    },
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Join the Cause',
        item: `${siteUrl}/join-the-cause`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Higher Commitment Donors',
        item: `${siteUrl}/join-the-cause/higher-commitment-donors`,
      },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Script
        id="hni-webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Script
        id="hni-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Header Banner - Mobile Optimized */}
      <div className="relative w-full h-[40vh] min-h-[300px] sm:h-[45vh] sm:min-h-[350px] md:h-[55vh] md:min-h-[450px] lg:h-[65vh] lg:min-h-[550px] xl:h-[70vh] xl:min-h-[600px]">
          <Image
          src="/Join the cause/Higher Commitment Donors/Media/Higher Commitment Donors Banner.png"
          alt="education donation in India - Higher Commitment Donors Banner"
          fill
          className="object-contain sm:object-cover object-center"
          priority
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 md:bg-opacity-40 flex items-center justify-center">
          <div className="container mx-auto px-4 py-8 md:py-12">
            <div className="max-w-4xl mx-auto text-center text-white">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 md:mb-4 lg:mb-6 leading-tight">
                Education Donation in India: Empower Young Athletes
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-2 md:mb-3 lg:mb-4 px-2 leading-relaxed">
                Sponsor dreams, fund legacies, and watch young athletes rise.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Introduction */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="prose prose-lg max-w-none text-center mb-12">
            <p className="text-xl md:text-2xl font-semibold text-gray-800 mb-6">
              Every champion has a story
            </p>
            <p className="text-lg text-gray-700 mb-4">
              But behind that story is someone who chose to believe before anyone else did.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              At SPOCO, we invite you to be that believer - not through charity, but through purpose. Your contribution as a High-Net-Worth Donor builds the foundation on which young talent stands tall. You don&apos;t just fund a cause; you build futures that carry your legacy forward.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              When you make an education donation in India through SPOCO, you directly empower young athletes with access to quality education, professional training, infrastructure, and scholarships. Your <a href="/donate" className="seo-link">donation</a> creates pathways for rural talent to excel both academically and athletically. Similar to impactful initiatives by organizations like <a href="https://www.maheshfoundation.in/" className="seo-link" target="_blank" rel="noopener noreferrer">Mahesh Foundation</a> and programs aligned with <a href="https://spoco.org/index.php/khelo-india/" className="seo-link" target="_blank" rel="noopener noreferrer">Khelo India</a>, our programs focus on holistic development. Through strategic <a href="/csr" className="seo-link">CSR partnerships</a>, you support high-impact programs that build future champions while creating lasting social change.
            </p>
          </div>

          {/* Impact Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-3xl font-bold text-center mb-6 text-primary-600">
              From Raw Talent to Real Triumph - The Impact You Create
            </h2>
            <div className="space-y-4 text-gray-700 text-lg">
              <p>
                Your support transforms potential into performance.
              </p>
              <p>
                From advanced training facilities to professional nutrition programs, your generosity fills the gaps that stop small-town athletes from becoming national names.
              </p>
              <p className="font-semibold text-primary-600">
                Your contribution doesn&apos;t just create opportunity it creates impact that multiplies inspiring families, communities, and generations to believe in what&apos;s possible.
              </p>
              <p>
                An education donation in India to SPOCO goes beyond financial support. It provides comprehensive educational resources, sports infrastructure, mentorship programs, and scholarship opportunities that enable students to excel both in the classroom and on the field. Your education donation in India helps us maintain our commitment to providing quality CBSE and Kannada medium education alongside world-class sports training.
              </p>
              <p>
                Through your education donation in India, we can continue offering programs that combine academic excellence with athletic achievement. This holistic approach ensures that students receive not just training, but the complete foundation needed for long-term success. Your contribution supports our mission to build champions who are educated, skilled, and ready to represent India on global platforms.
              </p>
            </div>
          </div>
        </div>

        {/* Donation Options */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            High-Impact Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {hniDonorOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => openModal(option)}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition text-left cursor-pointer"
              >
                <div className="h-48 relative overflow-hidden m-0 p-0">
                  <Image
                    src={encodeURI(option.image)}
                    alt={`education donation in India - ${option.title}`}
                    fill
                    className="object-cover m-0 p-0"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    style={{ objectPosition: 'top' }}
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-3 text-primary-600">
                    {option.title}
                  </h3>
                  <p className="text-gray-700">{option.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Why Choose SPOCO Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-center mb-6 text-primary-600">
              Why Choose SPOCO for Your Education Donation in India?
            </h2>
            <div className="space-y-4 text-gray-700 text-lg">
              <p>
                SPOCO Sports School Chandargi has been transforming lives since 1984, making us one of India&apos;s most trusted institutions for education donation in India. With four decades of proven impact, we have successfully nurtured thousands of students who have gone on to achieve excellence in sports and academics.
              </p>
              <p>
                When you make an education donation in India to SPOCO, you invest in an organization that understands the unique needs of rural athletes. Our comprehensive programs combine CBSE and Kannada medium education with professional sports training across multiple disciplines including cycling, hockey, wrestling, athletics, and traditional sports.
              </p>
              <p>
                Your education donation in India enables us to provide scholarships, infrastructure development, training equipment, nutrition programs, and educational resources that create lasting impact. We ensure that every contribution directly supports students&apos; growth and development, with complete transparency and accountability.
              </p>
              <p>
                Learn more about our <a href="/about" className="seo-link">educational programs</a> and how your support can create transformational change for young athletes across India.
              </p>
            </div>
          </div>
        </div>

        {/* Transparency Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-center mb-6 text-primary-600">
              Transparency That Matches Your Trust
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Every rupee donated is monitored, tracked, and reported with full transparency. You&apos;ll receive updates, athlete profiles, and progress stories that reflect exactly how your support creates impact. Our education donation in India programs are backed by complete financial transparency, utilization certificates, and detailed impact reports.
            </p>
            <p className="text-xl font-semibold text-center text-primary-600">
              Your name doesn&apos;t just go on a plaque it lives in the hearts of those who dared to dream.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">Join the Champions&apos; Circle Fund the Next Victory</h2>
          <Link
            href="/contact-us"
            className="bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg inline-block"
          >
            Join Now
          </Link>
        </div>
      </div>

      {/* Donor Option Dialog Modal */}
      {isModalOpen && selectedOption && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
              <h2 className="text-2xl font-bold text-gray-800">{selectedOption.title}</h2>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700 transition"
                aria-label="Close"
              >
                <FiX size={24} />
              </button>
            </div>

            <div className="p-6">
              {/* Option Image */}
              <div className="flex justify-center mb-6">
                <div className="h-96 w-full max-w-2xl relative">
                  <Image
                    src={encodeURI(selectedOption.image)}
                    alt={`education donation in India - ${selectedOption.title}`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 672px"
                  />
                </div>
              </div>

              {/* Option Content */}
              <div className="prose prose-lg max-w-none mb-8">
                <p className="text-xl text-gray-700 mb-4">{selectedOption.description}</p>
                {selectedOption.content && (
                  <div className="text-gray-600 whitespace-pre-line">{selectedOption.content}</div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center gap-4">
                <Link
                  href="/donate?donation_type=csr"
                  onClick={closeModal}
                  className="bg-gradient-primary text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition text-lg"
                >
                  Donate Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}








