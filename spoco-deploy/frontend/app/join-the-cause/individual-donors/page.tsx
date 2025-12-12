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

const individualDonorOptions: DonorOption[] = [
  {
    image: '/Join the cause/Individual Donors/Media/Sponsor a Student.png',
    title: 'Sponsor a Student',
    description: 'Become the Reason a Talent Doesn\'t Give Up',
    content: 'Many promising athletes lose opportunities due to financial barriers. By sponsoring a student for a year, you ensure they stay in school, stay on the field, and stay motivated. You become their anchor, their confidence, and their biggest chance at success.',
  },
  {
    image: '/Join the cause/Individual Donors/Media/Sponsor Essentials.png',
    title: 'Sponsor Essentials',
    description: 'Give Them the Gear to Step Into Their Potential',
    content: 'By sponsoring essentials like jerseys, shoes, equipment, and nutrition packs, you give young athletes the basic tools they need to train with dignity and confidence. Your support removes everyday hurdles and lets them focus on what matters - giving their best.',
  },
  {
    image: '/Join the cause/Individual Donors/Media/Support Education.png',
    title: 'Support Education',
    description: 'Strengthen Their Mind, Shape Their Future',
    content: 'Fund a child\'s schooling and academic guidance for a year. Your contribution ensures they receive structured learning, personal attention, and the academic support they need to excel in studies while pursuing their sport. You help them build a future beyond limitations.',
  },
  {
    image: '/Join the cause/Individual Donors/Media/General Donations.png',
    title: 'General Donations',
    description: 'Help Us Build Stronger Athletes, Together',
    content: 'General contributions power the backbone of SPOCO: coaching quality, sports equipment, wellness programs, and campus development. Your support reaches every student, uplifting the collective growth of all our athletes throughout the year.',
  },
]

export default function IndividualDonorsPage() {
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
    name: 'Sponsor a Child in India | Empower Education & Sports',
    description: 'Sponsor a child in India and transform their future through education and sports. Support rural student athletes with essentials, training and opportunities to thrive.',
    url: `${siteUrl}/join-the-cause/individual-donors`,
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
        name: 'Individual Donors',
        item: `${siteUrl}/join-the-cause/individual-donors`,
      },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Script
        id="individual-webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Script
        id="individual-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Header Banner - Mobile Optimized */}
      <div className="relative w-full h-[40vh] min-h-[300px] sm:h-[45vh] sm:min-h-[350px] md:h-[55vh] md:min-h-[450px] lg:h-[65vh] lg:min-h-[550px] xl:h-[70vh] xl:min-h-[600px]">
        <Image
          src="/Join the cause/Individual Donors/Media/Individual Donors Banner.png"
          alt="Sponsor a child in India - Individual Donors Banner"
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
                Sponsor a Child in India: Adopt a Dream. Empower a Life.
              </h1>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-2 md:mb-3 lg:mb-4 px-2 leading-relaxed">
                You don&apos;t need to be wealthy to change a future just willing to believe in one
              </p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold px-2">
                &quot;Empower Education. Uplift Potential. Transform Lives.&quot;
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
              Every athlete starts somewhere often with nothing more than a spark of hope.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              At SPOCO, we make sure that spark doesn&apos;t fade.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              As an individual, your contribution directly supports one student&apos;s journey from their classroom to the competition field. Whether it&apos;s a jersey, a nutrition kit, or a year-long adoption, your gift fuels their determination to keep going. When you sponsor a child in India, you adopt a dream and empower a life.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              When you sponsor a child in India through SPOCO, your contribution provides education, sports resources, nutrition, and real opportunities to grow and compete. Similar to programs like <a href="https://www.maheshfoundation.in/" className="seo-link" target="_blank" rel="noopener noreferrer">Mahesh Foundation</a> and <a href="https://spoco.org/index.php/khelo-india/" className="seo-link" target="_blank" rel="noopener noreferrer">Khelo India</a>, we focus on holistic development through sports and education. Your support helps us adopt a dream for each child and empower their life with the tools they need to succeed.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              Your support through our <a href="/donate/encourage-a-student" className="seo-link">student sponsorship program</a> and <a href="/about" className="seo-link">educational initiatives</a> helps transform lives and build champions. Every contribution, no matter the size, makes a meaningful difference in helping rural athletes reach their full potential.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Since 1984, SPOCO Sports School Chandargi has been providing opportunities for underprivileged children to excel in both academics and sports. When you sponsor a child in India through our programs, you are investing in their future, giving them access to quality education, professional sports training, and the support they need to become confident, capable individuals. Your contribution goes directly to providing essentials like school fees, sports equipment, nutritious meals, and mentorship programs that help students thrive both on and off the field.
            </p>
          </div>

          {/* Impact Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-3xl font-bold text-center mb-6 text-primary-600">
              See the Difference Your Donation Creates in Real Lives
            </h2>
            <div className="space-y-4 text-gray-700 text-lg">
              <p>
                Imagine being the reason a child gets to compete in their first tournament.
              </p>
              <p>
                The reason they stop worrying about travel costs and start focusing on their dream.
              </p>
              <p className="font-semibold text-primary-600">
                That&apos;s what your contribution does. It takes one more barrier away.
              </p>
              <p className="text-lg text-gray-700">
                By choosing to sponsor a child in India, you become part of a movement that transforms lives through consistent support and genuine care. When you adopt a dream and empower a life, you create lasting change that extends far beyond individual success, inspiring entire communities to believe in possibilities.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Our programs ensure that every sponsored child receives comprehensive support including academic tutoring, sports coaching, health check-ups, and personal development workshops. This holistic approach helps students develop not just as athletes, but as well-rounded individuals ready to face life&apos;s challenges with confidence and resilience.
              </p>
              <p className="text-xl font-semibold">
                You&apos;re not just giving, you&apos;re joining their team and helping them adopt a dream that will empower their life forever.
              </p>
            </div>
          </div>
        </div>

        {/* Donation Options */}
        <div className="max-w-6xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            How You Can Help
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {individualDonorOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => openModal(option)}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition text-left cursor-pointer"
              >
                <div className="h-48 relative overflow-hidden m-0 p-0">
                  <Image
                    src={encodeURI(option.image)}
                    alt={`Sponsor a child in India - ${option.title}`}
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

        {/* Why Sponsor Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-center mb-6 text-primary-600">
              Why Sponsor a Child in India Through SPOCO?
            </h2>
            <div className="space-y-4 text-gray-700 text-lg">
              <p>
                SPOCO Sports School Chandargi has been transforming lives since 1984, providing comprehensive support to rural athletes who would otherwise lack access to quality education and professional sports training. When you sponsor a child in India through our program, you are directly contributing to breaking the cycle of poverty and creating opportunities for success.
              </p>
              <p>
                Our residential school model ensures that sponsored children receive round-the-clock care, structured learning, and dedicated sports coaching. This holistic approach helps students excel academically while developing their athletic skills, creating a strong foundation for their future careers in sports, education, or other fields.
              </p>
              <p>
                Each sponsored child benefits from personalized attention, mentorship programs, and access to state-of-the-art sports facilities. Your contribution helps provide not just financial support, but also emotional guidance and encouragement that helps children believe in their potential and work towards achieving their dreams.
              </p>
            </div>
          </div>
        </div>

        {/* Contribution Impact */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-center mb-6 text-primary-600">
              Your Contribution Goes Directly Where It Matters Most
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              We ensure every contribution is utilized efficiently and ethically, with complete transparency in how funds are allocated and used. All donations are tracked and reported, ensuring your support reaches the children who need it most.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              You&apos;ll receive quarterly updates, athlete stories, and measurable outcomes so you can see the change you&apos;ve created. Regular reports include academic progress, sports achievements, and personal growth milestones, giving you a clear picture of how your sponsorship is making a difference.
            </p>
            <p className="text-lg text-gray-700 mb-4">
              When you sponsor a child in India through SPOCO, you join a community of compassionate individuals who understand that education and sports together can break cycles of poverty and create pathways to success. Your investment in a child&apos;s future today becomes their foundation for tomorrow.
            </p>
            <p className="text-xl font-semibold text-center text-primary-600 mb-4">
              It&apos;s not about how much you give, it&apos;s about the dream you choose to believe in.
            </p>
            <p className="text-lg text-gray-700 text-center">
              Start your journey to adopt a dream and empower a life today. Together, we can create a brighter future for rural athletes across India.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 text-gray-800">Adopt a Student Today</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/donate?donation_type=individual"
              className="bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
            >
              Adopt Now
            </Link>
            <Link
              href="/contact-us"
              className="bg-white text-primary-600 border-2 border-primary-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-50 transition shadow-lg"
            >
              Get Our Newsletter
            </Link>
          </div>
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
                    alt={`Sponsor a child in India - ${selectedOption.title}`}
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
                  href="/donate?donation_type=individual"
                  onClick={closeModal}
                  className="bg-gradient-primary text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition text-lg"
                >
                  Adopt Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}







