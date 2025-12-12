'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import { FiX } from 'react-icons/fi'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://donate.spoco.org'

interface VolunteerOpportunity {
  image: string
  title: string
  description?: string
}

const volunteerOpportunities: VolunteerOpportunity[] = [
  {
    image: '/Be a Volunteer/Media/Event Coordination.png',
    title: 'Event Coordination & Ground Support',
    description: 'Help coordinate sporting events, manage on-ground activities, and ensure smooth execution of tournaments and competitions.',
  },
  {
    image: '/Be a Volunteer/Media/Sports & Fitness Professionals.png',
    title: 'Athlete Assistance & Registration',
    description: 'Assist athletes during events, help with registration processes, and provide support during competitions.',
  },
  {
    image: '/Be a Volunteer/Media/Media .png',
    title: 'Logistics & Equipment Handling',
    description: 'Manage sports equipment, handle logistics, and ensure all necessary resources are available for events.',
  },
  {
    image: '/Be a Volunteer/Media/Media .png',
    title: 'Social Media Support & Photography',
    description: 'Capture moments, create content, and help promote SPOCO\'s activities through social media and photography.',
  },
  {
    image: '/Be a Volunteer/Media/Medical & Health Support.png',
    title: 'Medical / Refreshment / Help Desk Support',
    description: 'Provide medical assistance, manage refreshments, and help at information desks during events.',
  },
  {
    image: '/Be a Volunteer/Media/Students & Young Sports Enthusiasts.png',
    title: 'Community Outreach & Awareness Drives',
    description: 'Engage with communities, spread awareness about SPOCO\'s mission, and help expand our reach.',
  },
]

const benefits = [
  {
    title: 'Make a Difference',
    description: 'Help athletes of all backgrounds chase their dreams.',
  },
  {
    title: 'Gain Leadership Experience',
    description: 'Work with coaches, professionals, and organizing teams.',
  },
  {
    title: 'Be Part of Major Sporting Events',
    description: 'From district-level tournaments to national championships.',
  },
  {
    title: 'Learn on the Field',
    description: 'Improve your teamwork, coordination, management, and communication skills.',
  },
  {
    title: 'Certificate and Recognition',
    description: 'Build your profile with a valued volunteering certificate.',
  },
]

export default function BeAVolunteerPage() {
  const [selectedOpportunity, setSelectedOpportunity] = useState<VolunteerOpportunity | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = (opportunity: VolunteerOpportunity) => {
    setSelectedOpportunity(opportunity)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedOpportunity(null)
  }

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Sports Volunteer Opportunities in India | SPOCO',
    description: 'Support young athletes through sports volunteer opportunities in India. Help with events, training support and community programs at SPOCO Sports School.',
    url: `${siteUrl}/be-a-volunteer`,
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
        name: 'Be a Volunteer',
        item: `${siteUrl}/be-a-volunteer`,
      },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Script
        id="volunteer-webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Script
        id="volunteer-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Header Banner */}
      <div className="relative w-full h-64 md:h-96 bg-gray-900">
          <Image
          src={encodeURI("/Be a Volunteer/Media/Be a volunteer Banner.png")}
          alt="sports volunteer opportunities in India - Be a Volunteer Header"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white text-center px-4">
            Sports Volunteer Opportunities in India: Support Young Athletes
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Introduction */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="prose prose-lg max-w-none text-center mb-12">
            <p className="text-lg text-gray-700 mb-6">
              At SPOCO, we believe that sports can change lives. From nurturing young talent to
              creating opportunities for athletes in rural and urban communities, every initiative
              we run is built on passion, discipline, and teamwork.
            </p>
            <p className="text-xl font-semibold text-primary-600 mb-6">
              But we don't do it alone our volunteers are the heart of SPOCO.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              They are the energy behind the events, the support behind the athletes, and the
              driving force that keeps our mission growing.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              SPOCO offers meaningful sports volunteer opportunities in India, enabling individuals to support young athletes through events, coordination and community initiatives. When you volunteer with student athletes at SPOCO, you become part of a movement that transforms lives through sports and education. Our <a href="/events" className="seo-link">sports events</a> rely on dedicated volunteers who help coordinate competitions, assist athletes, and ensure successful execution of tournaments that give rural youth opportunities to compete and excel.
            </p>
            <p className="text-lg text-gray-700">
              If you believe in creating impact, empowering youth, and building a healthier,
              stronger community this is your chance to be part of something real. Through <a href="/csr" className="seo-link">volunteer sports school programs</a>, you can support young athletes India while contributing to meaningful community transformation.
            </p>
          </div>
        </div>

        {/* Benefits */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Why Sports Volunteer Opportunities Matter
          </h2>
          <p className="text-lg text-gray-700 mb-8 text-center max-w-3xl mx-auto">
            Sports volunteer opportunities in India at SPOCO provide you with a unique chance to support young athletes India while gaining valuable experience. When you volunteer to support rural youth sports, you help create pathways for talented athletes to access training, compete in tournaments, and develop skills that shape their future. Our sports event volunteering opportunities connect passionate individuals with meaningful ways to make a difference.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold mb-3 text-primary-600">
                  {benefit.title}
                </h3>
                <p className="text-gray-700">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What Do Volunteers Do */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            Volunteer Roles to Support Athletes
          </h2>
          <p className="text-xl text-center text-gray-600 mb-8">
            As a SPOCO Volunteer, you may contribute by:
          </p>
          <p className="text-lg text-gray-700 mb-12 text-center max-w-3xl mx-auto">
            Through sports volunteer opportunities in India at SPOCO, volunteers play crucial roles in supporting student athletes during training sessions, competitions, and community programs. Whether you volunteer for sports events India or help with daily training support, your contribution enables athletes to focus on their performance while you gain hands-on experience in sports management, event coordination, and youth development.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {volunteerOpportunities.map((opportunity, index) => (
              <button
                key={index}
                onClick={() => openModal(opportunity)}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition text-left cursor-pointer"
              >
                <div className="h-64 md:h-72 relative overflow-hidden m-0 p-0">
                  <Image
                    src={encodeURI(opportunity.image)}
                    alt={`sports volunteer opportunities in India - ${opportunity.title}`}
                    fill
                    className="object-cover m-0 p-0"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectPosition: 'top' }}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-primary-600">
                    {opportunity.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 bg-primary-50 rounded-lg p-8 text-center">
            <p className="text-lg text-gray-700 mb-6">
              <span className="font-semibold">No prior experience is needed.</span> Just enthusiasm,
              commitment, and a willingness to help
            </p>
            <Link
              href="/volunteer-registration"
              className="inline-block bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
            >
              Register Now
            </Link>
          </div>
        </div>

        {/* Who Can Join */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <h2 className="text-4xl font-bold mb-6 text-gray-800">Who Can Volunteer at SPOCO?</h2>
            <p className="text-3xl font-bold text-primary-600 mb-4">Age 18+ are Welcome</p>
            <p className="text-lg text-gray-700 mb-6">
              Your Time Can Inspire Someone's Success
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Sports volunteer opportunities in India at SPOCO are open to individuals who want to support young athletes India through meaningful engagement. Whether you're interested in volunteering for sports events India or want to volunteer with student athletes during training sessions, we welcome passionate individuals ready to contribute their time and skills. No prior experience is required - just enthusiasm, commitment, and a genuine desire to support rural youth sports.
            </p>
            <p className="text-lg text-gray-700">
              Through our volunteer sports school programs, you'll work alongside coaches, event organizers, and other volunteers to create an environment where student athletes can thrive. Your involvement helps ensure that sports events run smoothly, athletes receive proper support, and community programs reach those who need them most.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="bg-gradient-primary text-white rounded-lg p-12">
            <p className="text-2xl font-semibold mb-4">Every champion has a team.</p>
            <p className="text-2xl font-semibold mb-4">And every movement needs people who care.</p>
            <p className="text-3xl font-bold mb-8">Be that person. Be that change.</p>
            <p className="text-2xl font-semibold mb-8">Join SPOCO as a Volunteer.</p>
            <Link
              href="/volunteer-registration"
              className="inline-block bg-white text-primary-600 px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
            >
              Register Now
            </Link>
          </div>
        </div>

        {/* Volunteer Opportunity Dialog Modal */}
        {isModalOpen && selectedOpportunity && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <div
              className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
                <h2 className="text-2xl font-bold text-gray-800">{selectedOpportunity.title}</h2>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700 transition"
                  aria-label="Close"
                >
                  <FiX size={24} />
                </button>
              </div>

              <div className="p-6">
                {/* Opportunity Image */}
                <div className="flex justify-center mb-6">
                  <div className="h-96 w-full max-w-2xl relative">
                    <Image
                      src={encodeURI(selectedOpportunity.image)}
                      alt={`sports volunteer opportunities in India - ${selectedOpportunity.title}`}
                      fill
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, 672px"
                    />
                  </div>
                </div>

                {/* Opportunity Content */}
                <div className="prose prose-lg max-w-none mb-8">
                  {selectedOpportunity.description && (
                    <p className="text-xl text-gray-700 mb-4 text-center">
                      {selectedOpportunity.description}
                    </p>
                  )}
                </div>

                {/* Action Button */}
                <div className="flex justify-center gap-4">
                  <Link
                    href="/volunteer-registration"
                    onClick={closeModal}
                    className="bg-gradient-primary text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition text-lg"
                  >
                    Register Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

