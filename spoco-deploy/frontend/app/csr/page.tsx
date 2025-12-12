'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import { FiX } from 'react-icons/fi'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://donate.spoco.org'

interface CSRBenefit {
  image: string
  title: string
  description: string
  content?: string
}

const csrBenefits: CSRBenefit[] = [
  {
    image: '/CSR/Media/CSR Contributions.png',
    title: 'CSR Contributions',
    description:
      "Your partnership qualifies under India's CSR and income tax regulations helping you meet CSR mandates while creating visible change.",
  },
  {
    image: '/CSR/Media/Brand Credibility & Goodwill.png',
    title: 'Brand Credibility & Goodwill',
    description:
      'Align your company with youth empowerment, sports excellence, and education.',
  },
  {
    image: '/CSR/Media/Employee Pride & Engagement.png',
    title: 'Employee Pride & Engagement',
    description:
      'Involve your teams in volunteer drives, mentorships, or local sports events.',
  },
  {
    image: '/CSR/Media/Measurable Impact & Visibility.png',
    title: 'Measurable Impact & Visibility',
    description:
      'Receive transparent impact reports, event highlights, and community recognition.',
  },
  {
    image: '/CSR/Media/Long-Term Legacy.png',
    title: 'Long-Term Legacy',
    description:
      'Associate your brand with real transformation not just transactions.',
  },
]

const contributionOptions = [
  'Sponsor Sports Programs',
  'Support Infrastructure',
  'Sponsor a Team or Athlete',
  'Invest in Education',
  'Community Development',
]

export default function CSRPage() {
  const [selectedBenefit, setSelectedBenefit] = useState<CSRBenefit | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = (benefit: CSRBenefit) => {
    setSelectedBenefit(benefit)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedBenefit(null)
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'CSR Funding in India | Partner for Sports & Education',
    description: 'Support students and athletes through CSR funding in India. Partner with SPOCO to build opportunities and enable real community transformation.',
    url: `${siteUrl}/csr`,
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
        name: 'CSR Funding',
        item: `${siteUrl}/csr`,
      },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Script
        id="csr-webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Script
        id="csr-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Header Banner */}
      <div className="relative w-full h-64 md:h-96 bg-gray-900">
          <Image
          src={encodeURI("/CSR/Media/CSR Banner.png")}
          alt="CSR funding in India - CSR Header"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white text-center px-4">
            CSR Funding in India: Partner for Sports & Education
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Introduction */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="prose prose-lg max-w-none text-center mb-12">
            <p className="text-xl md:text-2xl font-semibold text-gray-800 mb-6">
              Every great athlete begins with a dream but it takes a village to make that dream
              real.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              At SPOCO, we bridge the gap between raw potential and real opportunity through sports
              and education.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Your organisation&apos;s CSR support can become the reason a young athlete steps onto a
              field, a student steps into a classroom, and a community steps toward progress.
            </p>
            <p className="text-lg text-gray-700">
              When you invest in CSR funding in India through SPOCO, you partner with an organization committed to transforming lives through sports and education. Your <a href="/join-the-cause/companies-organizations" className="seo-link">CSR funding in India</a> enables us to provide scholarships, infrastructure, training, and educational resources that create lasting impact. Similar to impactful initiatives by organizations like <a href="https://www.maheshfoundation.in/" className="seo-link" target="_blank" rel="noopener noreferrer">Mahesh Foundation</a> and programs aligned with <a href="https://spoco.org/index.php/khelo-india/" className="seo-link" target="_blank" rel="noopener noreferrer">Khelo India</a>, our CSR funding in India programs focus on holistic development. Through strategic <a href="/about" className="seo-link">partnerships</a>, you support real community transformation while building opportunities for students and athletes across India.
            </p>
          </div>

          {/* Why CSR Matters */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-3xl font-bold text-center mb-6 text-primary-600">
              Why CSR in Sports and Education Matters?
            </h2>
            <p className="text-lg font-semibold text-center mb-6 text-gray-800">
              Because talent deserves a fighting chance
            </p>
            <p className="text-gray-700 mb-4">
              India is filled with promising young minds and spirited athletes but many never get
              the chance to chase their dreams. Limited access to training, nutrition, education,
              and guidance keeps potential locked away.
            </p>
            <p className="text-lg font-semibold text-primary-600 text-center mb-4">
              Your CSR partnership can change that.
            </p>
            <p className="text-gray-700 text-lg">
              CSR funding in India through SPOCO provides comprehensive support for sports development, education, and community empowerment. Your CSR funding in India helps us maintain world-class training facilities, educational programs, and infrastructure that enable students to excel both academically and athletically. Through strategic CSR funding in India, we create pathways for rural talent to reach their full potential while building stronger, more empowered communities.
            </p>
          </div>

          {/* What SPOCO Helps Build */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <h3 className="text-xl font-semibold mb-3 text-primary-600">Build access</h3>
              <p className="text-gray-700">
                Provides sports infrastructure, training, and educational support to under-resourced
                communities.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <h3 className="text-xl font-semibold mb-3 text-primary-600">Empower youth</h3>
              <p className="text-gray-700">
                Teamwork, discipline, and confidence by engaging students in meaningful athletic
                activities and skill development programs.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <h3 className="text-xl font-semibold mb-3 text-primary-600">Drive inclusion</h3>
              <p className="text-gray-700">
                Ensure that boys and girls have equal opportunities to learn, play, grow, and reach
                their full potential.
              </p>
            </div>
          </div>

          <div className="bg-primary-50 rounded-lg p-8 text-center mb-12">
            <p className="text-xl font-semibold text-gray-800 mb-6">
              This is not charity, this is investment in the future. Your contribution shapes
              tomorrow's leaders, champions, and changemakers.
            </p>
            <Link
              href="/schedule-demo"
              className="inline-block bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
            >
              Schedule Demo
            </Link>
          </div>
        </div>

        {/* What Your Company Gains */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            What Your Company Gains
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12">
            Purpose that performs. Impact that inspires.
          </p>
          <p className="text-lg text-gray-700 mb-8 text-center max-w-3xl mx-auto">
            Corporate Social Responsibility is not just a legal requirement, it&apos;s a powerful
            opportunity for your brand to stand for something larger. Partnering with SPOCO offers
            your organisation tangible benefits:
          </p>
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-6 text-primary-600">
              Why Choose SPOCO for CSR Funding in India?
            </h3>
            <div className="space-y-4 text-gray-700 text-lg">
              <p>
                SPOCO Sports School Chandargi has been transforming lives since 1984, making us one of India&apos;s most trusted partners for CSR funding in India. With four decades of proven impact, we have successfully nurtured thousands of students who have achieved excellence in sports and academics.
              </p>
              <p>
                When you invest in CSR funding in India through SPOCO, you partner with an organization that understands the unique needs of rural athletes and students. Our comprehensive programs combine CBSE and Kannada medium education with professional sports training across multiple disciplines including cycling, hockey, wrestling, athletics, and traditional sports.
              </p>
              <p>
                Your CSR funding in India enables us to provide scholarships, infrastructure development, training equipment, nutrition programs, and educational resources that create lasting impact. We ensure that every contribution directly supports students&apos; growth and development, with complete transparency and accountability.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {csrBenefits.map((benefit, index) => (
              <button
                key={index}
                onClick={() => openModal(benefit)}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition text-left cursor-pointer"
              >
                <div className="h-64 md:h-72 relative overflow-hidden m-0 p-0">
                  <Image
                    src={encodeURI(benefit.image)}
                    alt={`CSR funding in India - ${benefit.title}`}
                    fill
                    className="object-cover m-0 p-0"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectPosition: 'top' }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-primary-600">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-700">{benefit.description}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-xl font-semibold text-gray-800 mb-6">
              When you empower a child to dream, your brand becomes part of that dream.
            </p>
            <Link
              href="/schedule-demo"
              className="inline-block bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
            >
              Schedule Demo
            </Link>
          </div>
        </div>

        {/* How You Can Contribute */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            How You Can Contribute
          </h2>
          <p className="text-xl text-center text-gray-600 mb-8">
            Choose your impact. We&apos;ll make it count.
          </p>
          <p className="text-lg text-gray-700 mb-8 text-center">
            Every company&apos;s CSR goals are unique and so are our initiatives. At SPOCO, we provide
            multiple avenues for you to create direct, measurable impact:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {contributionOptions.map((option, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
              >
                <h3 className="text-lg font-semibold text-primary-600 mb-2">{option}</h3>
                {index === 0 && (
                  <p className="text-gray-700">Fund athlete training camps, tournaments, and coaching sessions.</p>
                )}
                {index === 1 && (
                  <p className="text-gray-700">Help us build better grounds, equipment centers, and sports academies.</p>
                )}
                {index === 2 && (
                  <p className="text-gray-700">Sponsor a specific group of students or a local sports team for a season.</p>
                )}
                {index === 3 && (
                  <p className="text-gray-700">Fund scholarships, digital classrooms, or mentorship initiatives for student-athletes.</p>
                )}
                {index === 4 && (
                  <p className="text-gray-700">Collaborate on nutrition, health, and life-skill programs for underprivileged youth.</p>
                )}
              </div>
            ))}
          </div>

          <div className="bg-primary-50 rounded-lg p-8 text-center">
            <p className="text-lg text-gray-700 mb-6">
              Each initiative is structured to deliver measurable impact reports and recognition to
              our partners. Whether you fund one student or an entire academy you change the future.
            </p>
            <Link
              href="/schedule-demo"
              className="inline-block bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
            >
              Schedule Demo
            </Link>
          </div>
        </div>

        {/* Transparency & Accountability */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            Transparency & Accountability
          </h2>
          <p className="text-xl text-center text-gray-600 mb-8">
            Every rupee. Every result. Every report.
          </p>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <span className="text-primary-600 mr-3">✓</span>
                <span>Regular progress and financial reports</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3">✓</span>
                <span>Verified utilisation certificates and audit statements</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3">✓</span>
                <span>Dedicated CSR liaison team for communication</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3">✓</span>
                <span>Real stories and testimonials from beneficiaries</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-3">✓</span>
                <span>Compliance with the Companies Act (CSR Section 135) and tax laws</span>
              </li>
            </ul>
            <p className="mt-8 text-lg font-semibold text-center text-gray-800">
              Your investment doesn't disappear into numbers, it transforms into visible,
              verifiable impact.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">Join Hands. Build Futures.</h2>
          <p className="text-xl font-semibold mb-4 text-primary-600">Your CSR today, their tomorrow.</p>
          <p className="text-lg text-gray-700 mb-8">
            When your organisation partners with SPOCO, you&apos;re not just checking a CSR box you&apos;re
            helping a generation dream louder, play harder, and aim higher.
          </p>
          <p className="text-xl font-semibold text-gray-800 mb-8">
            Together, let&apos;s make Corporate Social Responsibility not just a mandate but a movement.
          </p>

          <div className="bg-gradient-primary text-white rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold mb-6">Start Your CSR Journey with SPOCO Today</h3>
            <p className="text-lg mb-8">
              Let&apos;s turn your corporate purpose into India&apos;s next story of success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/schedule-demo"
                className="bg-white text-primary-600 px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
              >
                Schedule Demo
              </Link>
              <Link
                href="/contact-us"
                className="bg-white bg-opacity-20 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-30 transition border-2 border-white"
              >
                Get Our Newsletter
              </Link>
            </div>
          </div>
        </div>

        {/* CSR Benefit Dialog Modal */}
        {isModalOpen && selectedBenefit && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <div
              className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
                <h2 className="text-2xl font-bold text-gray-800">{selectedBenefit.title}</h2>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 transition"
                  aria-label="Close"
                >
                  <FiX size={24} />
                </button>
              </div>

              <div className="p-6">
                {/* Benefit Image */}
                <div className="flex justify-center mb-6">
                  <div className="h-64 w-64 relative">
                    <Image
                      src={encodeURI(selectedBenefit.image)}
                      alt={`CSR funding in India - ${selectedBenefit.title}`}
                      fill
                      className="object-contain"
                      sizes="256px"
                    />
                  </div>
                </div>

                {/* Benefit Content */}
                <div className="prose prose-lg max-w-none mb-8">
                  <p className="text-xl text-gray-700 mb-4 text-center">
                    {selectedBenefit.description}
                  </p>
                  {selectedBenefit.content && (
                    <div className="text-gray-600 whitespace-pre-line">{selectedBenefit.content}</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}










