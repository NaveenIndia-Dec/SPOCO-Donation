'use client'

import Link from 'next/link'

interface Achievement {
  sport: string
  achievements: string[]
}

const achievementsData: Achievement[] = [
  {
    sport: 'Hockey',
    achievements: [
      '2017 – State level tournament held at CHANDARGI and got third place ( 16 students participated)',
      '2017 – State level meet held at Madakeri got Second place ( 5 students participated)',
      '2018 – State level meet held at Madakeri got Third place ( 16 students participated)',
      '2023 – State level meet held at Madakeri got Third place ( 7 students participated)',
      '2023 – State level meet held at Chikodi got Second place ( 13 students participated under 19.)',
    ],
  },
  {
    sport: 'Athletics',
    achievements: [
      '2016-2017 – State level Discus throw held at Bagalakot got First Place (1 Student)',
      '2016-2017 – State level Hammer throw held at Bagalakot got Third Place (1 Student)',
      '2016-2017 – State level Javelin throw held at Adichunchanagiri got Third Place (1 Student)',
    ],
  },
  {
    sport: 'Cycling',
    achievements: [
      '2016 – National Level association tournament 10 K M I T T under 14 held at Kerala and got First Place.',
      '2016- National Level association tournament I T T under 16 held at pune and got second Place.',
      '2016- National Level association tournament XIII National MTB under 16 held at Kerala and got first Place.',
      '2016- National Level association tournament 10 KM Time Trail under 14 held at Alighar and got Second Place.',
      '2017 – National Level association tournament 10 K M Time Trial under 16 held at Karnataka and got Third Place.',
      '2017- National Level association tournament 2 Lap Massed Start under 16 held at Maharashtra and got Third Place.',
      '2017- National Level association tournament 10 KM Time Trail under 16 held at Karnataka and got first Place.',
      '2017- National Level association tournament 10 KM Time Trail under 16 held at Karnataka and got first Place.',
      '2017- National Level association tournament 4 KM Team Pursuit under 18 held at Delhi and got first Place',
      '2023- National Level association tournament 20 KM TTT under 14 held at Maharashtra and got Second Place ( 2 Participants)',
      '2023- National Level association tournament 40 KM TTT under 18 held at Maharashtra and got Second Place',
      '2023- National Level association tournament 4 KM T P under 18 held at Ranchi and got Second Place ( 2 Participants)',
      '2024- National Level association tournament 20 K M TTT under 14 held at Karnataka and got Second Place',
      '2024- National Level association tournament 20 K M TTT under 16 held at Karnataka and got Third Place',
      '2024- National Level association tournament 30 K M TTT under 16 held at Karnataka and got Third Place',
      '2024- National Level association tournament 40 K M TTT under 18 held at Karnataka and got Second Place',
      '2024- National Level association tournament 60 K M TTT under 18 held at Karnataka and got Third Place',
    ],
  },
  {
    sport: 'Judo',
    achievements: [
      '2023 – 2024 – State Level competition held at Bangalore secured third Place.',
    ],
  },
  {
    sport: 'Volley Ball',
    achievements: [
      '2016-17 – State Level Competition held at Channai secured First place and selected to national level.',
      '2016-2017 – State Level Competition held at Mangalore secured First Place.',
      '2017-2018 – State Level Competition held at Nippani secured First Place.',
    ],
  },
  {
    sport: 'Sepak Tekraw',
    achievements: [
      '2016-2017 – National Level Competition held at Davanagere secured third Place ( 16 Participants)',
      '2017-2018 – State Level Competition held at Davanagere secured First Place ( 10 Participants)',
      '2022-2023 – National Level Competition held at Odisha secured Third Place ( 01 Participants)',
      '2023-2024 – National Level Competition held at Davanagere secured Third Place ( 03 Participants)',
    ],
  },
  {
    sport: 'Kho-Kho',
    achievements: [
      '2016-2017 – State Level Competition held at Gokak Secured First Place ( 03 Participants)',
      '2017-2018 – National Level Competition held at Rachoti Secured First Place ( 01 Participants)',
      '2018-2019 – National Level Competition held at Kathak Secured Second Place ( 03 Participants)',
      '2022-2023 – State Level Competition held at Phaltan & Satara Secured Second Place ( 02 Participants)',
    ],
  },
  {
    sport: 'Atya-Patya',
    achievements: [
      '2016-2017 – National Level Competition held at Channai Secured First Place ( 07 Participants)',
      '2016-2017 – International Level Competition held at Bhutan Secured First Place ( 01 Participants)',
      '2017-2018 – National Level Competition held at Dharwad Secured Second Place ( 07 Participants)',
      '2018-2019 – National Level Competition held at Odisha Secured Second Place ( 15 Participants)',
      '2022-2023 – National Level Competition held at Haryana Secured First Place ( 13 Participants)',
      '2023-2024 – National Level Competition held at Maharashtra Secured Second Place ( 08 Participants)',
      '2023-2024 – National Level Competition held at Puducherry Secured Third Place ( 07 Participants)',
    ],
  },
  {
    sport: 'Gymnastic',
    achievements: [
      '2023-24 – National level Competition held at Maharashtra ( 6 participants)',
    ],
  },
  {
    sport: 'Wrestling',
    achievements: [
      '2018-2019 – State Level competition held at Bangalore secured Second Place (01 Participation)',
      '2019-2020 – State Level competition held at Chikamagaluru secured Third Place (01 Participation)',
      '2021-2022 – State Level competition held at Gadag secured Third Place (01 Participation)',
      '2023-2024 – State Level competition held at Bagalkote secured Second Place (01 Participation)',
      '2023-2024 – State Level competition held at Haliyal secured Third Place (01 Participation)',
      '2023-2024 – State Level competition held at Bangalore secured Second Place (02 Participation)',
    ],
  },
]

export default function AchievementsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6 transition"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>

          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 mb-12">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary-600">Our Achievements</h1>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
                Celebrating the remarkable achievements of our athletes at state, national, and international levels. 
                These victories represent years of dedication, hard work, and the unwavering support of our community.
              </p>
              
              {/* Achievements Video */}
              <div className="max-w-2xl mx-auto mb-12">
                <div className="rounded-lg overflow-hidden shadow-xl bg-black">
                  <video
                    controls
                    className="w-full h-auto max-h-[400px]"
                    preload="metadata"
                  >
                    <source src="/Our winners/Media/SPOCO Athelete Spotlight reel  1.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <p className="text-center text-gray-600 mt-4 text-sm font-medium">
                  Watch our athletes in action - SPOCO Athlete Spotlight
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {achievementsData.map((sport, index) => (
                <div key={index} className="border-b border-gray-200 pb-8 last:border-b-0">
                  <h2 className="text-3xl font-bold mb-6 text-primary-600">{sport.sport}</h2>
                  <div className="space-y-3">
                    {sport.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-start">
                        <span className="text-primary-600 mr-3 mt-1">🏆</span>
                        <p className="text-gray-700 text-lg flex-1">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

