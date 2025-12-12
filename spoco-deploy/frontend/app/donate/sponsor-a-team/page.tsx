'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { FiX } from 'react-icons/fi'

interface Team {
  id: string
  name: string
  slug: string
  image: string
  content: string
}

const teams: Team[] = [
  {
    id: 'athletics',
    name: 'Athletics',
    slug: 'athletics',
    image: '/Donation Types/Sponsor a team/Athletics-icon.png',
    content: `Coach Name: Gopal K Appinbail

Team Members: Aditya B Haibatti, Anish N Padiyappanavar, Preetam M Santibastwad, Preetham S Talawar, Soham S Jadhav, Arnav S Hampilmath, Aditya R Teli, Durgesh H Jakkannavar, Parth A Kadam, Aditya S Katrabadi, S Bharath, Aadarsh A mulakuri, Vishwa V Pattar, Swayam S Bulli, Shankar P Giddali

Achievements:
2016-2017 – State level Discus throw held at Bagalakot got First Place (1 Student)
2016-2017 – State level Hammer throw held at Bagalakot got Third Place (1 Student)
2016-2017 – State level Javelin throw held at Adichunchanagiri got Third Place (1 Student)

Equipments & Nutrition: ₹3,00,000 – ₹7,00,000
• Hurdles
• Javelins
• Shot puts
• Spikes
• Jerseys
• Shoes
• Track facility maintenance
• Coaching and Physio
• Nutrition (6 months)`,
  },
  {
    id: 'atya-patya',
    name: 'Atya-Patya',
    slug: 'atya-patya',
    image: '/Donation Types/Sponsor a team/Atya Patya-icon.png',
    content: `Coach Name: Lakshman Lamani

Team Members: Sandeep.M.ullagadi, Gururaj.B.konnur, Preetam.D.patil, Vedant.B.obi, Rehan.M.jamakhan, Shreyas.S.tenginamarad, Sainath.U.padagal, Ajay.M.itnal, Shridhar.V.ningaraddi, Mallikarjun.A.basai, Channabasappa.R.kallapur, Shlok.S.ranganagoudar, Abhinav.V.angadi, Basanagouda.N.patil, Vijay.H.Indulkar, Gurunath.S.jankoti, Pruthvi.K.ukumnal, Sukrit.S.fattepur, Anjaneya.S.hosamani

Achievements:
2016-2017 – National Level Competition held at Chennai Secured First Place (07 Participants)
2016-2017 – International Level Competition held at Bhutan Secured First Place (01 Participants)
2017-2018 – National Level Competition held at Dharwad Secured Second Place (07 Participants)
2018-2019 – National Level Competition held at Odisha Secured Second Place (15 Participants)
2022-2023 – National Level Competition held at Haryana Secured First Place (13 Participants)
2023-2024 – National Level Competition held at Maharashtra Secured Second Place (08 Participants)
2023-2024 – National Level Competition held at Puducherry Secured Third Place (07 Participants)

Equipments & Nutrition: ₹60,000 – ₹1,50,000
• Cones
• Boundary Markers
• Whistles
• Jerseys
• Practice Sets
• Facility: Ground marking & Maintenance
• Coaching (monthly honorarium)
• 6 months snacks & hydration`,
  },
  {
    id: 'cycling',
    name: 'Cycling',
    slug: 'cycling',
    image: '/Donation Types/Sponsor a team/Cycling -icon.png',
    content: `Coach Name: B. B. Vijayanagar

Team Members: SPOCO Team

Achievements:
Multiple National Level championships including First Place in 2016 National Level association tournament 10 KM ITT under 14 held at Kerala, First Place in 2016 National Level association tournament XIII National MTB under 16 held at Kerala, and many more state and national level victories.

Equipments & Nutrition: ₹60,000 – ₹1,50,000
• Racing Bicycles (5–10 units)
• Safety Gear (helmets, gloves, shoes)
• Training essentials & recovery supplements
• Road/Track facility access
• Coaching & mechanics
• 6 months snacks & hydration`,
  },
  {
    id: 'sepak-takraw',
    name: 'Sepak Takraw',
    slug: 'sepak-takraw',
    image: '/Donation Types/Sponsor a team/Sepak Takraw-icon.png',
    content: `Coach Name: L. C. Lamani

Team Members: Satvik S Tilgar, Vijay B Hosmani, Ajay F Hottinavar, Preetam R Shebannavar, Vinay V Pujer, Shashank S Macha, Siddeshwar S Vittalapur, Soham M Patil, Rohit M Kamanagoudar, Arun M Shintri, Arun S Kattikar, Manju M Shirgumpi, Nandan K Shintri, Ishwar V Rathod, Preetam N Lamani, Preetam Y Mannur, Parshuram R Shedbal, Pranav S khot, Akhil D Bolettin

Achievements:
2016-2017 – National Level Competition held at Davanagere secured Third Place (16 Participants)
2017-2018 – State Level Competition held at Davanagere secured First Place (10 Participants)
2022-2023 – National Level Competition held at Odisha secured Third Place (01 Participants)
2023-2024 – National Level Competition held at Davanagere secured Third Place (03 Participants)

Equipments & Nutrition: ₹1,50,000 – ₹3,00,000
• Balls & nets
• Jerseys
• Footwear
• Indoor/outdoor court setup
• Coaching
• Nutrition (6 months)`,
  },
  {
    id: 'hockey',
    name: 'Hockey',
    slug: 'hockey',
    image: '/Donation Types/Sponsor a team/Hockey -icon.png',
    content: `Coach Name: H. Halesh

Team Members: Srujan Vasan, Krishanraj Rotti, Preetam Patil, Vijay Marapur, Samrth Meti, Malappa Balavgol, Praveen Potadar, Shashank Mali, Akash Veershetti, Aditya Yakkundi, Arav Mali, Vittal Balavgol, Ullas Kambar, Samarth Ganachari

Achievements:
2017 – State level tournament held at CHANDARGI and got Third place (16 students participated)
2017 – State level meet held at Madakeri got Second place (5 students participated)
2018 – State level meet held at Madakeri got Third place (16 students participated)
2023 – State level meet held at Madakeri got Third place (7 students participated)
2023 – State level meet held at Chikodi got Second place (13 students participated under 19)

Equipments & Nutrition: ₹3,00,000 – ₹6,00,000
• Sticks
• Balls
• Goal posts
• Jerseys
• Pads
• Protective gear
• Facility: turf upkeep / ground ren
• Coaching & fitness trainers
• Training essentials(team diet for 6 months)`,
  },
  {
    id: 'kho-kho',
    name: 'Kho-Kho',
    slug: 'kho-kho',
    image: '/Donation Types/Sponsor a team/Kho-Kho-icon.png',
    content: `Coach Name: L. C. Lamani

Team Members: Arun.S.Lamani, Niranjan.S.Bakari, Samarth.T.Tarihal, Akshaya.M.Hiremath, Nagaraj.A.Bachagoudar, Pradeep.U.Ingalagi, Prajwal.S.Ingalagi, Jeevan.K.Ramashetti, Basavaraj.S.Shegunashi, Dhanaraj.D.Jadhav, Abhishek.I.Shivalli, Vilas.K.Jain, Gangadar.K.Vastrad, Sharanbasava.S.Patil, Sidharthgouda.D.Patil, Vedant.G.Tahashildar, Kartik.C.Hosakoti, Vaishak.M.Hansanur, Basangouda.M.Patil, Hanamanthgouda.P.Kenchangodar, Arun.R.Kambi, B.Punithreddy

Achievements:
2016-2017 – State Level Competition held at Gokak Secured First Place (03 Participants)
2017-2018 – National Level Competition held at Rachoti Secured First Place (01 Participants)
2018-2019 – National Level Competition held at Kathak Secured Second Place (03 Participants)
2022-2023 – State Level Competition held at Phaltan & Satara Secured Second Place (02 Participants)

Equipments & Nutrition: ₹10,000 – ₹25,000 / month
• Boundary ropes
• Timer
• Training kits
• Jerseys
• Practice Sets
• Jerseys
• practice Bibs
• Ground maintenance
• Coaching
• Nutrition (6 months)`,
  },
  {
    id: 'wrestling',
    name: 'Wrestling',
    slug: 'wrestling',
    image: '/Donation Types/Sponsor a team/Wrestling-icon.png',
    content: `Coach Name: Manjunath T

Team Members: Balesh.J., Malangouda.S., Amul.S., Naveen.P., Kumar.K., Praful.M., Manikanta.s., Sachin.K., Shrinivas.B., Akash.B., Krishna.R., Abhishek.S., Yashavanta.b., Mallikarjun.H., ShivaKumar.T., Mahesh.M., Basavaraj.H., Manjunath.H., Karthik.S., Prajwal.M., Krishnagouda.P., Samarth.K.

Achievements:
2018-2019 – State Level competition held at Bangalore secured Second Place (01 Participation)
2019-2020 – State Level competition held at Chikamagaluru secured Third Place (01 Participation)
2021-2022 – State Level competition held at Gadag secured Third Place (01 Participation)
2023-2024 – State Level competition held at Bagalkote secured Second Place (01 Participation)
2023-2024 – State Level competition held at Haliyal secured Third Place (01 Participation)
2023-2024 – State Level competition held at Bangalore secured Second Place (02 Participation)

Equipments & Nutrition: ₹3,00,000 – ₹6,00,000
• Wrestling mats (1–2)
• Jerseys
• Singlets & safety gear
• Facility upkeep
• Expert coaching
• 6 months snacks & hydration`,
  },
  {
    id: 'malkhamb',
    name: 'Malkhamb',
    slug: 'malkhamb',
    image: '/Donation Types/Sponsor a team/Malkhamb-icon.png',
    content: `Coach Name: [To be updated]

Team Members: [To be updated]

Achievements:
[To be updated]

Equipments & Nutrition: [To be updated]
• Specialized equipment
• Training facilities
• Coaching support
• Nutrition support`,
  },
]

export default function SponsorATeamPage() {
  const router = useRouter()
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null)

  const handleDonateNow = (team: Team) => {
    // Redirect to donation form with team slug as query parameter
    router.push(`/donate?team=${team.slug}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6 transition"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>

          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
            <div className="text-center mb-12">
              <div className="h-64 relative mb-8">
                <Image
                  src={encodeURI('/Donation Types/Media/Sponser-a-team-icon.png')}
                  alt="Sponsor a Team"
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary-600">Sponsor a Team</h1>
              <p className="text-xl text-gray-700">
                Support our sports teams at SPOCO Sports Academy
              </p>
            </div>

            <div className="prose prose-lg max-w-none mb-12">
              <h2 className="text-3xl font-bold mb-8 text-primary-600">Teams at SPOCO</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
                {teams.map((team) => (
                  <button
                    key={team.id}
                    onClick={() => setSelectedTeam(team)}
                    className="bg-gray-50 rounded-lg p-4 text-center font-semibold text-gray-800 hover:bg-primary-50 hover:shadow-md transition cursor-pointer group"
                  >
                    <div className="h-24 w-24 mx-auto mb-3 relative">
                      <Image
                        src={encodeURI(team.image)}
                        alt={team.name}
                        fill
                        className="object-contain group-hover:scale-110 transition-transform"
                        sizes="96px"
                      />
                    </div>
                    <p className="text-sm md:text-base">{team.name}</p>
                  </button>
                ))}
              </div>

              <h2 className="text-3xl font-bold mb-6 text-primary-600">Title Tag Sponsorship</h2>
              <p className="text-lg text-gray-700 mb-4">
                A Title Tag is the highest form of sponsorship recognition. It is reserved exclusively for our largest donors, giving them the honor of having their name or organization permanently associated with our facilities, programs, or initiatives.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Think of it as a legacy your contribution becomes an enduring part of SPOCO School&apos;s growth story.
              </p>

              <h3 className="text-2xl font-bold mb-4 text-primary-600">Benefits of Title Tag Sponsorship</h3>
              <ul className="space-y-3 text-gray-700 mb-8">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Exclusive Naming Rights</strong> – Associate your name or organization with a facility, initiative, or program.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Permanent Visibility</strong> – Recognition in all school communications, reports, and on our official website.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Prestige in Events</strong> – Special acknowledgment at every school function, tournament, and press release connected to the project you supported.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Legacy Recognition</strong> – Unlike general sponsorships, Title Tags establish your name as a lasting contributor to education and sports development.</span>
                </li>
              </ul>

              <h2 className="text-3xl font-bold mb-6 text-primary-600">Jersey Branding Sponsorship</h2>
              <p className="text-lg text-gray-700 mb-4">
                At SPOCO School, sports is more than just a game it&apos;s discipline, teamwork, and the pursuit of excellence. When you sponsor a team, your brand doesn&apos;t just stay on paper; it moves with the players, competes in tournaments, and inspires every match.
              </p>

              <h3 className="text-2xl font-bold mb-4 text-primary-600">Benefits of Jersey Branding Sponsorship</h3>
              <ul className="space-y-3 text-gray-700 mb-8">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Logo on Team Jerseys</strong> – Your brand is proudly displayed on the jerseys of the team you support.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Tournament Visibility</strong> – Every match, practice, and championship becomes a platform for your brand.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">•</span>
                  <span><strong>Photographic & Media Exposure</strong> – Team photos, event coverage, and press highlights often feature jerseys, giving your brand extra visibility.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Team Dialog Modal */}
      {selectedTeam && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedTeam(null)}
        >
          <div
            className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center z-10">
              <h2 className="text-2xl font-bold text-gray-800">{selectedTeam.name}</h2>
              <button
                onClick={() => setSelectedTeam(null)}
                className="text-gray-500 hover:text-gray-700 transition"
                aria-label="Close"
              >
                <FiX size={24} />
              </button>
            </div>

            <div className="p-6">
              {/* Team Icon */}
              <div className="flex justify-center mb-6">
                <div className="h-48 w-48 relative">
                  <Image
                    src={encodeURI(selectedTeam.image)}
                    alt={selectedTeam.name}
                    fill
                    className="object-contain"
                    sizes="192px"
                  />
                </div>
              </div>

              {/* Team Content */}
              <div className="prose prose-lg max-w-none mb-8">
                {selectedTeam.content.split('\n\n').map((paragraph, index) => (
                  <div key={index} className="mb-4">
                    {paragraph.split('\n').map((line, lineIndex) => {
                      if (line.trim().startsWith('Coach Name:')) {
                        return (
                          <p key={lineIndex} className="text-xl font-semibold text-primary-600 mb-2">
                            {line.trim()}
                          </p>
                        )
                      } else if (line.trim().startsWith('Team Members:')) {
                        return (
                          <div key={lineIndex} className="mb-4">
                            <p className="font-semibold text-gray-800 mb-1">{line.trim()}</p>
                          </div>
                        )
                      } else if (line.trim().startsWith('Achievements:')) {
                        return (
                          <div key={lineIndex} className="mb-4">
                            <p className="text-xl font-semibold text-primary-600 mb-2">{line.trim()}</p>
                          </div>
                        )
                      } else if (line.trim().startsWith('Equipments & Nutrition:')) {
                        return (
                          <div key={lineIndex} className="mb-4">
                            <p className="text-xl font-semibold text-primary-600 mb-2">{line.trim()}</p>
                          </div>
                        )
                      } else if (line.trim().startsWith('•')) {
                        return (
                          <p key={lineIndex} className="ml-4 text-gray-700 mb-1">
                            {line.trim()}
                          </p>
                        )
                      } else if (line.trim()) {
                        return (
                          <p key={lineIndex} className="text-gray-700 mb-1">
                            {line.trim()}
                          </p>
                        )
                      }
                      return null
                    })}
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={() => handleDonateNow(selectedTeam)}
                  className="bg-gradient-primary text-white px-8 py-3 rounded-full text-lg font-semibold hover:opacity-90 transition shadow-lg"
                >
                  Donate Now
                </button>
                <Link
                  href={`/team-enquiry?team=${selectedTeam.slug}`}
                  onClick={() => setSelectedTeam(null)}
                  className="bg-white text-primary-600 border-2 border-primary-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-primary-50 transition shadow-lg text-center"
                >
                  Know More
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}






