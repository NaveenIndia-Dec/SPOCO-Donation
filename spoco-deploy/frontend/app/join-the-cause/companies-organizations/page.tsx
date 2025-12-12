'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import { FiCheckCircle, FiX } from 'react-icons/fi'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://donate.spoco.org'

interface DonorOption {
  image: string
  title: string
  description: string
  content?: string
}

const companyOptions: DonorOption[] = [
  {
    image: '/Join the cause/Companies & Organizations/Media/CSR Collaborations.png',
    title: 'CSR Collaborations',
    description: 'Build Futures. Build Goodwill. Build Impact.',
    content: 'Through CSR collaboration, your organisation becomes a catalyst for youth empowerment in Chandargi. Every contribution turns into better facilities, better support, and better opportunities for students who deserve every chance to grow.',
  },
  {
    image: '/Join the cause/Companies & Organizations/Media/Sponsorships.png',
    title: 'Sponsorships',
    description: 'Turn Sponsorship Into a Story of Growth',
    content: 'Support sports events or teams and let your brand be associated with progress, opportunity, and youth empowerment. Every match played, every win celebrated carries your name and your purpose forward.',
  },
  {
    image: '/Join the cause/Companies & Organizations/Media/Infrastructure Development.png',
    title: 'Infrastructure Development',
    description: 'Build the Spaces That Build Their Future',
    content: 'Your support helps us upgrade classrooms, playgrounds, training zones, sanitation facilities, and essential campus structures. By funding infrastructure, you\'re giving rural children a safe, dignified, and inspiring environment where learning and sports can truly flourish.',
  },
  {
    image: '/Join the cause/Companies & Organizations/Media/Employee Volunteering.png',
    title: 'Employee Volunteering',
    description: 'Where Corporate Teams Become Community Mentors',
    content: 'Encourage your staff to share their expertise, stories, and experiences in classrooms or sports settings. Employee volunteering boosts student motivation and also deepens your organisation\'s culture of empathy, teamwork, and social responsibility.',
  },
]

export default function CompaniesOrganizationsPage() {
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
    name: 'CSR Partnerships in India | Partner with SPOCO',
    description: 'Partner with SPOCO for CSR partnerships in India and create real social impact through sports, education and infrastructure support. Build brand purpose.',
    url: `${siteUrl}/join-the-cause/companies-organizations`,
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
        name: 'Companies & Organizations',
        item: `${siteUrl}/join-the-cause/companies-organizations`,
      },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Script
        id="companies-webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Script
        id="companies-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Header Banner - Mobile Optimized */}
      <div className="relative w-full h-[40vh] min-h-[300px] sm:h-[45vh] sm:min-h-[350px] md:h-[55vh] md:min-h-[450px] lg:h-[65vh] lg:min-h-[550px] xl:h-[70vh] xl:min-h-[600px]">
        <Image
          src="/Join the cause/Companies & Organizations/Media/Companies & Organizations Banner.png"
          alt="CSR partnerships in India - Companies & Organizations Banner"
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
                CSR Partnerships in India: Champion a Cause. Build a Brand with Purpose
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-2 md:mb-3 lg:mb-4 px-2 leading-relaxed">
                Partner with SPOCO to turn your CSR into a legacy that inspires communities and strengthens your brand identity
              </p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold px-2">
                &quot;Where Brand Vision Meets Social Transformation&quot;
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
              In every winning story, there&apos;s a partner who made it possible.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              As a company, your brand can become that partner, a symbol of belief, empowerment, and community growth. When you champion a cause and build a brand with purpose, you create lasting impact that goes beyond business objectives.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              When you collaborate with SPOCO for CSR partnerships in India, your CSR goes beyond compliance. It becomes a movement that drives real impact helping young athletes train, compete, and represent with pride. Through strategic CSR partnerships in India, we help companies champion a cause while building a brand with purpose. Similar to successful CSR initiatives by organizations like <a href="https://www.maheshfoundation.in/" className="seo-link" target="_blank" rel="noopener noreferrer">Mahesh Foundation</a> and programs aligned with <a href="https://spoco.org/index.php/khelo-india/" className="seo-link" target="_blank" rel="noopener noreferrer">Khelo India</a>, our partnerships focus on holistic development.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Your CSR partnerships in India with SPOCO create meaningful social impact through sports, education, and infrastructure support, empowering communities and strengthening your brand identity. Learn more about our <a href="/csr" className="seo-link">CSR programs</a> and how they align with your organization&apos;s <a href="/about" className="seo-link">social responsibility goals</a>.
            </p>
          </div>

          {/* Impact Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-3xl font-bold text-center mb-6 text-primary-600">
              See How Corporate Purpose Fuels National Progress
            </h2>
            <div className="space-y-4 text-gray-700 text-lg">
              <p>
                Through your partnership, we build more than facilities, we build confidence.
              </p>
              <p>
                Your support reaches local communities, ignites talent, and inspires others to join the cause.
              </p>
              <p className="font-semibold text-primary-600">
                In every jersey, banner, and story of success, your brand becomes part of something bigger than business.
              </p>
              <p className="text-lg text-gray-700">
                CSR partnerships in India with SPOCO provide your organization with a unique opportunity to support grassroots sports development while meeting your corporate social responsibility objectives. Our comprehensive programs span across education, sports training, infrastructure development, and community engagement, ensuring your CSR investment creates maximum impact.
              </p>
              <p className="text-lg text-gray-700">
                When companies engage in CSR partnerships in India through SPOCO, they become part of a legacy that has shaped thousands of lives over four decades. Your partnership helps us continue this mission while providing your brand with authentic stories of transformation that resonate with customers, employees, and stakeholders.
              </p>
            </div>
          </div>
        </div>

        {/* Partnership Options */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            Partnership Opportunities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => openModal(option)}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition text-left cursor-pointer"
              >
                <div className="h-48 relative overflow-hidden m-0 p-0">
                  <Image
                    src={encodeURI(option.image)}
                    alt={`CSR partnerships in India - ${option.title}`}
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

        {/* Why Partner Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-center mb-6 text-primary-600">
              Why Choose SPOCO for CSR Partnerships in India?
            </h2>
            <div className="space-y-4 text-gray-700 text-lg">
              <p>
                SPOCO Sports School Chandargi has been transforming lives since 1984, making us one of India&apos;s most established and trusted partners for CSR initiatives in sports and education. When you partner with SPOCO for CSR partnerships in India, you align with an organization that has four decades of proven impact in empowering rural athletes.
              </p>
              <p>
                Our CSR partnerships in India offer companies comprehensive benefits including tax exemptions under Section 80G and 12A, detailed impact reporting, brand visibility opportunities, and the satisfaction of creating measurable social change. Every partnership is structured to meet CSR compliance requirements while maximizing real-world impact.
              </p>
              <p>
                Through CSR partnerships in India with SPOCO, your organization gains access to our extensive network of coaches, educational resources, and sports infrastructure. This enables you to support holistic development programs that combine academic excellence with athletic achievement, creating well-rounded individuals ready to contribute to society.
              </p>
            </div>
          </div>
        </div>

        {/* Accountability Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-center mb-6 text-primary-600">
              Your CSR Funds, Our Shared Accountability
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              SPOCO ensures accountability through impact reports, visibility opportunities, and consistent recognition across all sponsored programs. Every collaboration is designed for measurable social impact and brand growth. We provide regular updates, financial transparency reports, and detailed documentation of how your CSR partnerships in India are creating positive change.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              All CSR partnerships in India with SPOCO are backed by complete financial transparency, utilization certificates, and comprehensive impact assessments. Our dedicated CSR liaison team ensures seamless communication and provides detailed reports that help you showcase your social responsibility initiatives to stakeholders and regulatory bodies.
            </p>
            <p className="text-xl font-semibold text-center text-primary-600 mb-4">
              Make your brand the reason a child gets to chase their dream.
            </p>
            <p className="text-lg text-center text-gray-700">
              Together, let&apos;s turn passion into purpose. Join us in creating CSR partnerships in India that truly transform communities and build a legacy of empowerment.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">Become a Partner in Change</h2>
          <Link
            href="/contact-us"
            className="bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg inline-block"
          >
            Be A Part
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
                    alt={`CSR partnerships in India - ${selectedOption.title}`}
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
                  href="/donate?donation_type=company"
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







