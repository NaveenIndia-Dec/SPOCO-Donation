'use client'

import Link from 'next/link'
import Image from 'next/image'
import Script from 'next/script'
import { FiCheckCircle } from 'react-icons/fi'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://donate.spoco.org'

export default function EngageWithSPOCOPage() {
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'CSR Volunteer Programs for Rural Student Development | SPOCO',
    description: 'CSR volunteer programs for rural students through workshops, mentorship, real-world exposure and industry engagement to build confidence and ambition.',
    url: `${siteUrl}/engage-with-spoco`,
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
        name: 'Engage with SPOCO',
        item: `${siteUrl}/engage-with-spoco`,
      },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Script
        id="engage-webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Script
        id="engage-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* Header Banner */}
      <div className="relative w-full h-64 md:h-96 bg-gray-900">
        <Image
          src={encodeURI("/Engage with SPOCO/Media/Engage with SPOCO banner.png")}
          alt="CSR volunteer programs for rural students - Engage with SPOCO Banner"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                CSR Volunteer Programs for Rural Student Development
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl font-semibold">
                Programs designed to provide students with real-world industry experience through visits, workshops, internships, and expert interactions.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Introduction Section */}
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <p className="text-lg text-gray-700 mb-6">
            At SPOCO, we believe that learning doesn't end with textbooks or training sessions. True growth happens when students experience the world beyond their village. Our <Link href="/about" className="text-gray-700">comprehensive educational approach</Link> combines classroom learning with real-world experiences.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            Our young learners come from rural and semi-urban communities, filled with curiosity, talent, and dreams. What they often lack is exposure - a chance to understand the industries, careers, technologies, and opportunities shaping today's world. Our <Link href="/csr" className="text-gray-700">CSR volunteer programs for rural students</Link> are designed to bridge this gap.
          </p>
          <p className="text-lg text-gray-700 mb-6">
            This is where you, the changemakers from industries, corporates, institutions, and organizations, can create life-changing impact. Through our comprehensive <Link href="https://spoco.org/index.php/about-us-2/" target="_blank" rel="noopener noreferrer" className="text-gray-700">CSR volunteer programs for rural students</Link>, we connect industry expertise with rural talent.
          </p>
          <p className="text-lg text-gray-700">
            Through workshops, seminars, and real-world interaction, you help students see what's possible, explore new pathways, and build ambitions they never knew they could have. Our <Link href="/schedule-visit" className="text-gray-700">CSR volunteer programs for rural students</Link> focus on building confidence, skills, and real-world exposure that transforms lives.
          </p>
        </div>

        {/* Why Industry Exposure Matters */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary-600">
              Why Industry Exposure Matters
            </h2>
            <p className="text-xl text-center text-gray-700 mb-8 font-semibold">
              Because one moment of inspiration can shape a lifetime.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              For many of our students, entering a classroom or stepping onto a <Link href="/achievements" className="text-gray-700">sports field</Link> is already a milestone. But when they finally see how their interests, skills, and passions connect to the real world - that is the moment transformation begins.
            </p>
            <p className="text-lg text-gray-700 mb-8 font-semibold text-primary-600">
              Your visit can ignite that spark.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              By bringing your people and your expertise to our campus, you help:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="bg-primary-50 rounded-lg p-6">
                <div className="flex items-start mb-3">
                  <FiCheckCircle className="text-primary-600 text-2xl mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-primary-600 mb-2">Expand Horizons</h3>
                    <p className="text-gray-700">Expose students to real industries, professions, technologies, and possibilities.</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary-50 rounded-lg p-6">
                <div className="flex items-start mb-3">
                  <FiCheckCircle className="text-primary-600 text-2xl mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-primary-600 mb-2">Build Confidence</h3>
                    <p className="text-gray-700">Show them that their background does not limit their future.</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary-50 rounded-lg p-6">
                <div className="flex items-start mb-3">
                  <FiCheckCircle className="text-primary-600 text-2xl mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-primary-600 mb-2">Ignite Ambition</h3>
                    <p className="text-gray-700">Help rural youth imagine themselves as future innovators, leaders, creators, athletes, and professionals.</p>
                  </div>
                </div>
              </div>

              <div className="bg-primary-50 rounded-lg p-6">
                <div className="flex items-start mb-3">
                  <FiCheckCircle className="text-primary-600 text-2xl mr-3 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-primary-600 mb-2">Connect Education to Life</h3>
                    <p className="text-gray-700">Turn theories into understanding, and dreams into career pathways.</p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-lg text-gray-700 mt-8 text-center font-semibold">
              Each workshop does more than teach. It plants the seeds of aspiration.
            </p>
            <div className="mt-8 text-center">
              <Link
                href="/schedule-visit"
                className="inline-block bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
              >
                Schedule a Visit
              </Link>
            </div>
          </div>
        </div>

        {/* Who Can Participate */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary-600">
              Who Can Participate
            </h2>
            <p className="text-xl text-center text-gray-700 mb-8 font-semibold">
              If you believe in creating opportunity, you belong here.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              We welcome organisations from every sector who want to contribute to rural student development, skill-building, and youth empowerment through our <Link href="/be-a-volunteer" className="text-gray-700">CSR volunteer programs for rural students</Link>:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="border-l-4 border-primary-600 pl-4">
                <h3 className="text-xl font-semibold text-primary-600 mb-2">Corporates & Companies</h3>
                <p className="text-gray-700">Ideal for CSR teams, HR initiatives, employee volunteering, and brand goodwill activities. Learn more about our <Link href="https://spoco.org/index.php/about-us-2/" target="_blank" rel="noopener noreferrer" className="text-gray-700">corporate social responsibility programs</Link>.</p>
              </div>

              <div className="border-l-4 border-primary-600 pl-4">
                <h3 className="text-xl font-semibold text-primary-600 mb-2">Educational Institutions</h3>
                <p className="text-gray-700">Colleges and universities offering academic sessions, industry insights, or <Link href="https://spoco.org/index.php/about-us-2/" target="_blank" rel="noopener noreferrer" className="text-gray-700">mentorship opportunities</Link> that align with educational standards.</p>
              </div>

              <div className="border-l-4 border-primary-600 pl-4">
                <h3 className="text-xl font-semibold text-primary-600 mb-2">Nonprofits & Skill Development Centres</h3>
                <p className="text-gray-700">Specialising in digital literacy, communication skills, career readiness, or life skills.</p>
              </div>

              <div className="border-l-4 border-primary-600 pl-4">
                <h3 className="text-xl font-semibold text-primary-600 mb-2">Government Departments & Industry Bodies</h3>
                <p className="text-gray-700">Promoting entrepreneurship, employment, youth development, and grassroots exposure.</p>
              </div>
            </div>

            <p className="text-lg text-gray-700 mt-8 text-center font-semibold">
              If your organisation wants to inspire, guide, and uplift young minds. This platform is made for you.
            </p>
            <div className="mt-8 text-center">
              <Link
                href="/schedule-visit"
                className="inline-block bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
              >
                Schedule a Visit
              </Link>
            </div>
          </div>
        </div>

        {/* How You Can Contribute */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary-600">
              How You Can Contribute
            </h2>
            <p className="text-xl text-center text-gray-700 mb-4 font-semibold">
              Bring your expertise. We'll handle everything else.
            </p>
            <p className="text-lg text-gray-700 mb-8 text-center">
              Your team chooses the format - we take care of coordination, logistics, and student engagement. Your effort becomes impact without complication.
            </p>
            <p className="text-lg text-gray-700 mb-6 font-semibold">
              Our CSR volunteer programs for rural students enable you to conduct:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <div className="h-48 relative">
                  <Image
                    src={encodeURI('/Engage with SPOCO/Media/Industrial visit at SPOCO.png')}
                    alt="CSR volunteer programs for rural students - Industrial visit at SPOCO"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary-600 mb-3">Industry-specific workshops</h3>
                  <p className="text-gray-700">(IT, finance, healthcare, marketing, engineering, manufacturing, sports science, etc.)</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <div className="h-48 relative">
                  <Image
                    src={encodeURI('/Engage with SPOCO/Media/Motivational talk at SPOCO.png')}
                    alt="CSR volunteer programs for rural students - Motivational talk at SPOCO"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary-600 mb-3">Motivational seminars</h3>
                  <p className="text-gray-700">Featuring leaders, achievers, and professionals.</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <div className="h-48 relative">
                  <Image
                    src={encodeURI('/Engage with SPOCO/Media/Tech talk at SPOCO.png')}
                    alt="CSR volunteer programs for rural students - Tech talk at SPOCO"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary-600 mb-3">Skill-building sessions</h3>
                  <p className="text-gray-700">Focused on leadership, communication, teamwork, creativity, entrepreneurship.</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg overflow-hidden">
                <div className="h-48 relative">
                  <Image
                    src={encodeURI('/Engage with SPOCO/Media/Planting trees at SPOCO.png')}
                    alt="CSR volunteer programs for rural students - Planting trees at SPOCO"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary-600 mb-3">Career guidance & mentorship clinics</h3>
                  <p className="text-gray-700">Helping students map possibilities and plan their paths.</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg overflow-hidden md:col-span-2">
                <div className="h-64 relative">
                  <Image
                    src={encodeURI('/Engage with SPOCO/Media/SPORTS CLINIC.png')}
                    alt="CSR volunteer programs for rural students - Sports Clinic at SPOCO"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 100vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary-600 mb-3">CSR-aligned outreach activities</h3>
                  <p className="text-gray-700">Sports clinics, health & nutrition drives, digital literacy camps, environmental awareness programs.</p>
                </div>
              </div>
            </div>

            <p className="text-lg text-gray-700 mt-8 text-center font-semibold">
              Every session becomes a bridge - connecting rural classrooms to today's industry-driven world.
            </p>
            <div className="mt-8 text-center">
              <Link
                href="/schedule-visit"
                className="inline-block bg-gradient-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
              >
                Schedule a Visit
              </Link>
            </div>
          </div>
        </div>

        {/* Why Partner With SPOCO */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary-600">
              Why Partner With SPOCO
            </h2>
            <p className="text-xl text-center text-gray-700 mb-8 font-semibold">
              We turn your purpose into practical, measurable impact.
            </p>
            <p className="text-lg text-gray-700 mb-8">
              A partnership with SPOCO ensures your organisation's contribution reaches those who need it most - effectively, smoothly, and professionally. Learn more about our <Link href="/csr" className="text-gray-700">CSR partnership opportunities</Link> and how we facilitate meaningful corporate engagement.
            </p>
            <p className="text-lg text-gray-700 mb-6 font-semibold">
              We provide:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              <div className="flex items-center">
                <FiCheckCircle className="text-primary-600 text-xl mr-3 flex-shrink-0" />
                <span className="text-gray-700">End-to-end logistical coordination</span>
              </div>
              <div className="flex items-center">
                <FiCheckCircle className="text-primary-600 text-xl mr-3 flex-shrink-0" />
                <span className="text-gray-700">On-ground support for your visiting team</span>
              </div>
              <div className="flex items-center">
                <FiCheckCircle className="text-primary-600 text-xl mr-3 flex-shrink-0" />
                <span className="text-gray-700">Media coverage & visibility for your brand</span>
              </div>
              <div className="flex items-center">
                <FiCheckCircle className="text-primary-600 text-xl mr-3 flex-shrink-0" />
                <span className="text-gray-700">CSR documentation & compliance support</span>
              </div>
              <div className="flex items-center">
                <FiCheckCircle className="text-primary-600 text-xl mr-3 flex-shrink-0" />
                <span className="text-gray-700">Post-event impact reports and feedback</span>
              </div>
              <div className="flex items-center">
                <FiCheckCircle className="text-primary-600 text-xl mr-3 flex-shrink-0" />
                <span className="text-gray-700">Opportunities for long-term engagement</span>
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-lg text-gray-700 mb-2 font-semibold">You bring the knowledge.</p>
              <p className="text-lg text-gray-700 mb-2 font-semibold">We bring passion.</p>
              <p className="text-xl text-primary-600 font-bold">Together, we bring change.</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="bg-gradient-primary text-white rounded-lg p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Build Exposure. Let's Build Futures.
            </h2>
            <p className="text-lg md:text-xl mb-6">
              Your visit could be the turning point in a young student's life.
            </p>
            <p className="text-lg md:text-xl mb-6">
              When your organisation steps into our school, you do more than conduct a workshop - you open minds, build dreams, and create confidence.
            </p>
            <p className="text-lg md:text-xl mb-8 font-semibold">
              Join us in connecting Chandargi's youth to the world they deserve to experience.
            </p>
            <p className="text-xl md:text-2xl font-bold mb-8">
              Partner With SPOCO for Industry Exposure Programs
            </p>
            <p className="text-lg md:text-xl mb-8">
              Let's inspire the next generation - one session at a time.
            </p>
            <Link
              href="/schedule-visit"
              className="inline-block bg-white text-primary-600 px-8 py-4 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
            >
              Schedule a Visit
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

