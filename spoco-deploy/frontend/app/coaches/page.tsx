'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FiX } from 'react-icons/fi'

interface Coach {
  id: string
  name: string
  slug: string
  image?: string
  profile: string
  discipline: string
  experience: string
  position: string
  awards: string
  education: string
  recognition: string
}

const coaches: Coach[] = [
  {
    id: 'gopal-k',
    name: 'Gopal K. Appinbail',
    slug: 'gopal-k',
    image: '/Coaches/Gopal K/Media/Gopal K Appinbail  Athletic Coach.png',
    discipline: 'Athletics',
    experience: '29 Years',
    position: 'Coach',
    profile: 'Coach Gopal K. Appinbail is a highly experienced Athletics Coach with 29 years of dedicated coaching and athletic excellence. Known for a commitment to nurturing young athletes, Gopal brings strong expertise in competitive performance and modern training methods.',
    awards: '🏅 Dasara District Level Champion (1995–96)',
    education: 'B.P.Ed, Certificate Course, NIS',
    recognition: 'Recognized for developing top-performing athletes and contributing to sports excellence at the state and national level.',
  },
  {
    id: 'lc-lamani',
    name: 'L.C. Lamani',
    slug: 'lc-lamani',
    image: '/Coaches/Lakshman-Lamani-Sepak-Tekraw-Coach-at-SPOCO.jpg',
    discipline: 'Kho-Kho / Atya-Patya / Sepak Takraw',
    experience: '29 Years',
    position: 'Coach',
    profile: 'Coach L.C. Lamani is a multi-sport coach specializing in Kho-Kho, Atya-Patya, and Sepak Takraw with 29 years of professional experience. His leadership and tactical knowledge have helped athletes achieve excellence across traditional Indian and modern sports.',
    awards: '🏅 National Gold (1987–90)',
    education: 'C.P.Ed, NIS (CC)',
    recognition: 'Training courses, mentorship programs, and advanced sports conditioning.',
  },
  {
    id: 'bhimappa-vijayanagar',
    name: 'Bhimappa B. Vijayanagar',
    slug: 'bhimappa-vijayanagar',
    image: '/Coaches/Bhimsi-Vijaynagar-Cycling-coach-at-SPOCO.jpg',
    discipline: 'Cycling',
    experience: '10+ Years',
    position: 'Coach',
    profile: 'Coach Bhimappa B. Vijayanagar is a highly experienced Cycling Coach with over 10 years of dedicated coaching and athletic excellence. Known for his commitment to nurturing young cyclists, he brings a strong background in competitive performance and sports education.',
    awards: '🏅 Best Cyclist – Senior National Games (2013)\n🥈 Silver Medalist – Senior National Games (2014)\n🥇 Gold Medalist – Senior National Games (2014)',
    education: 'B.P.Ed (2017–2019), M.P.Ed (2019–2020), Diploma NIS (2021)',
    recognition: 'Known for his innovative training programs and athlete-centered approach, Coach Bhimappa emphasizes extended training hours and advanced cycling techniques to help athletes achieve national-level success.',
  },
  {
    id: 'manjunath-t',
    name: 'Manjunath T',
    slug: 'manjunath-t',
    image: '/Coaches/Manjunath T/Media/Manjunath T Wrestling Coach.png',
    discipline: 'Wrestling',
    experience: '35 Years',
    position: 'Coach',
    profile: 'Coach Manjunath T is a renowned Wrestling Coach with 35 years of experience. His coaching focuses on developing physical strength, discipline, and competitive techniques among aspiring wrestlers.',
    awards: '🏅 University of Mysore (1983–86)',
    education: 'B.P.Ed, NS NIS Diploma (1987–88)',
    recognition: 'Dedicated to grooming athletes to represent at university, state, and national levels.',
  },
  {
    id: 'prakash-kalloli',
    name: 'Prakash V. Kalloli',
    slug: 'prakash-kalloli',
    image: '/Coaches/Prakash Kalloli.jpg',
    discipline: 'Football',
    experience: '27 Years',
    position: 'Coach',
    profile: 'Coach Prakash V. Kalloli is an accomplished Football Coach with nearly three decades of experience in player development and sports leadership. His mentorship focuses on physical fitness, skill development, and teamwork strategies that build competitive footballers.',
    awards: '🏅 Represented Karnataka State Football Team (1998–2000)\n🏅 Recognized for contribution to school-level football coaching',
    education: 'B.P.Ed, AIFF \'C\' License Coaching Certificate',
    recognition: 'Known for building tactical awareness and discipline in young footballers through structured coaching programs.',
  },
  {
    id: 'basavaraj-chougule',
    name: 'Basavaraj M. Chougule',
    slug: 'basavaraj-chougule',
    image: '/Coaches/Basavaraj Chougule.jpg',
    discipline: 'Gymnastics',
    experience: '25 Years',
    position: 'Coach',
    profile: 'Coach Basavaraj M. Chougule is an expert Gymnastics Coach with 25 years of coaching excellence. He has guided several gymnasts toward state and national recognition. His training philosophy focuses on flexibility, control, and artistic movement.',
    awards: '🏅 State-Level Gymnastics Gold Medalist (1999)\n🏅 Senior Coach Recognition Award – Karnataka Gymnastics Association',
    education: 'B.P.Ed, Diploma in Gymnastics Coaching (NIS)',
    recognition: 'Pioneered modern gymnastics training methods for young athletes in Karnataka.',
  },
  {
    id: 'shrishail-kumbar',
    name: 'Shrishail M. Kumbar',
    slug: 'shrishail-kumbar',
    image: '/Coaches/Shrishail Kumbar/Media/Shrisail Kumbar  Mallakamba &Yoga Coach.png',
    discipline: 'Yogasana & Mallakhamb',
    experience: '0.5 Years',
    position: 'Coach',
    profile: 'Coach Shrishail M. Kumbar is a young and passionate Yogasana and Mallakhamb Coach who integrates traditional sports with modern training methods. His focus lies in promoting flexibility, balance, and strength among students.',
    awards: '🏅 National Bronze Medal (2014)',
    education: 'B.E. in Ceramic & Cement Technology',
    recognition: 'Conducts specialized training courses to enhance core fitness and sports posture.',
  },
  {
    id: 'goudappa-janikal',
    name: 'Goudappa S. Jakinal',
    slug: 'goudappa-janikal',
    image: '/Coaches/Goudappa Janikal.jpg',
    discipline: 'Kabaddi',
    experience: '22 Years',
    position: 'Coach',
    profile: 'Coach Goudappa S. Jakinal is a seasoned Kabaddi Coach with over 22 years of professional coaching experience. He has successfully trained numerous athletes who have excelled at inter-school and district tournaments. Known for his dynamic teaching style, he emphasizes strength, strategy, and teamwork.',
    awards: '🏅 Dasara State Level Bronze Medalist (2000–01)\n🏅 Best Coach Award – Inter-District Kabaddi Championships',
    education: 'B.P.Ed, NIS Diploma in Coaching',
    recognition: 'Known for training athletes to represent Karnataka at state-level championships with exceptional performance.',
  },
  {
    id: 'h-halesh',
    name: 'H. Halesh',
    slug: 'h-halesh',
    image: '/Coaches/H Halesh/Media/H Halesh  Hockey Coach.png',
    discipline: 'Hockey',
    experience: '29 Years',
    position: 'Coach',
    profile: 'Coach H. Halesh is a highly experienced Hockey Coach with 29 years of coaching excellence. His coaching emphasizes discipline, teamwork, and strategy, empowering students to perform at state and national levels.',
    awards: '🏅 Best Coach Award\n🏅 Under-17 National Team Coach (2015–16)',
    education: 'C.P.Ed, NIS (CC)',
    recognition: 'Recognized for building winning teams and promoting sportsmanship through modern coaching techniques.',
  },
  {
    id: 'shivananda-patil',
    name: 'Shivanand D. Patil',
    slug: 'shivananda-patil',
    image: '/Coaches/Shivananda Patil.jpg',
    discipline: 'Handball',
    experience: '20 Years',
    position: 'Coach',
    profile: 'Coach Shivanand D. Patil is a highly skilled Handball Coach with 20 years of experience developing athletes in competitive team sports. He emphasizes endurance, coordination, and tactical gameplay, ensuring players perform at their best during tournaments.',
    awards: '🏅 Represented Karnataka in Senior Nationals (2003)\n🏅 Best Handball Coach – District Sports Meet',
    education: 'B.P.Ed, Handball Federation of India Coaching Certificate',
    recognition: 'Promotes teamwork and stamina-focused drills to help students compete at higher levels with confidence and skill.',
  },
  {
    id: 'shrikanth-rathod',
    name: 'Shrikant M. Rathod',
    slug: 'shrikanth-rathod',
    image: '/Coaches/Shrikanth Rathod/Media/Shrikant Rathod Volleyball Coach.png',
    discipline: 'Volleyball',
    experience: '1 Year',
    position: 'Coach',
    profile: 'Coach Shrikant M. Rathod is an energetic Volleyball Coach committed to developing young athletes through strategic gameplay and teamwork-based training. His enthusiasm and modern techniques bring out the best in every player.',
    awards: '🏅 University Blue (2024)',
    education: 'B.P.Ed (2023–25)',
    recognition: 'Encourages discipline and team coordination through progressive volleyball drills.',
  },
]

export default function CoachesPage() {
  const [selectedCoach, setSelectedCoach] = useState<Coach | null>(null)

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
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary-600">Meet Our Coaches</h1>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Our coaching team comprises highly qualified and experienced professionals dedicated to nurturing young talent across multiple sports disciplines. Each coach brings years of expertise, national-level achievements, and certified training credentials to ensure holistic athlete development.
              </p>
              <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
                Focused on discipline, performance, and personal growth, our coaches empower students to excel in both competitive sports and character building.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coaches.map((coach) => (
                <button
                  key={coach.id}
                  onClick={() => setSelectedCoach(coach)}
                  className="bg-gray-50 rounded-lg p-6 text-left hover:bg-primary-50 hover:shadow-md transition cursor-pointer group"
                >
                  <div className="h-64 md:h-72 w-full mb-4 relative rounded-lg overflow-hidden m-0 p-0">
                    {coach.image ? (
                      <Image
                        src={coach.image}
                        alt={coach.name}
                        fill
                        className="object-cover m-0 p-0 group-hover:scale-105 transition-transform"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        style={{ objectPosition: 'top' }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800 group-hover:text-primary-600 transition">
                    {coach.name}
                  </h3>
                  <p className="text-primary-600 font-semibold mb-2">{coach.discipline}</p>
                  <p className="text-gray-600 text-sm">{coach.experience} Experience</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Coach Dialog */}
      {selectedCoach && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedCoach(null)}>
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-primary-600">{selectedCoach.name}</h2>
              <button
                onClick={() => setSelectedCoach(null)}
                className="text-gray-500 hover:text-gray-700 transition"
              >
                <FiX size={24} />
              </button>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                {selectedCoach.image && (
                  <div className="h-80 w-full relative rounded-lg overflow-hidden m-0 p-0">
                    <Image
                      src={selectedCoach.image}
                      alt={selectedCoach.name}
                      fill
                      className="object-cover m-0 p-0"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectPosition: 'top' }}
                    />
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-bold mb-4 text-primary-600">Coaching Expertise</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="font-semibold text-gray-700">Discipline:</span>
                      <span className="ml-2 text-gray-600">{selectedCoach.discipline}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Position:</span>
                      <span className="ml-2 text-gray-600">{selectedCoach.position}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Experience:</span>
                      <span className="ml-2 text-gray-600">{selectedCoach.experience}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">School/Campus:</span>
                      <span className="ml-2 text-gray-600">S.M. Kaluti Composite Sports School, Chandargi</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-primary-600">Profile Summary</h3>
                <p className="text-gray-700 leading-relaxed">{selectedCoach.profile}</p>
              </div>

              {selectedCoach.awards && selectedCoach.awards !== 'To be updated' && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-3 text-primary-600">Awards & Achievements</h3>
                  <div className="text-gray-700 whitespace-pre-line">{selectedCoach.awards}</div>
                </div>
              )}

              {selectedCoach.education && selectedCoach.education !== 'To be updated' && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-3 text-primary-600">Education & Certifications</h3>
                  <p className="text-gray-700">{selectedCoach.education}</p>
                </div>
              )}

              {selectedCoach.recognition && selectedCoach.recognition !== 'To be updated' && (
                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-3 text-primary-600">Special Recognition</h3>
                  <p className="text-gray-700">{selectedCoach.recognition}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

