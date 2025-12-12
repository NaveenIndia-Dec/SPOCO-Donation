// Static events data based on folder structure
export interface Event {
  id: string
  title: string
  slug: string
  type: 'upcoming' | 'successful'
  image: string
  video?: string
  description: string
  content: string
  event_date?: string
}

// Helper function to create slug from title
function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export const events: Event[] = [
  // Upcoming Events
  {
    id: 'upcoming-1',
    title: 'Nation Road Cycling Championship',
    slug: 'spoco-qualifies-for-national-road-championship-2025',
    type: 'upcoming',
    image: '/Events/Upcoming Events/SPOCO Qualifies for National Road Championship 2025!/Media/SPOCO Qualifies for National Road Championship 2025.jpg',
    video: '/Events/Upcoming Events/SPOCO Qualifies for National Road Championship 2025!/Media/Cycling.mp4',
    description:
      'We are delighted to share a moment of immense pride for SPOCO and the Karnataka sporting community. Three of our cyclists have qualified for the National Road Championship 2025, scheduled to be held in Sambalpur, Odisha from 2nd to 6th December 2025.',
    content: `SPOCO Qualifies for National Road Championship 2025!
We are delighted to share a moment of immense pride for SPOCO and the Karnataka sporting community.

Three of our cyclists have qualified for the National Road Championship 2025, scheduled to be held in Sambalpur, Odisha from 2nd to 6th December 2025.

This achievement reflects their discipline, hard work, and the relentless support of our coaches, staff, and well-wishers.

Veeresh Belagali
Praful Hongi
Honnappa
Representing Karnataka

These young athletes will now compete at the highest national level carrying not only their dreams, but the hopes of our entire community. At SPOCO, we are committed to identifying talent early, nurturing them through structured training, and giving them the platform to shine. This qualification reaffirms our mission of building champions, one student at a time.

Support Their Journey - Be a Part of Their Success
Preparing for national-level championships involves training, nutrition, travel, equipment, and various performance support needs. You can help these athletes go farther.`,
    event_date: '2025-12-02',
  },

  // Successful Events
  {
    id: 'successful-1',
    title: "Atya Patya – Honoring India's Traditional Game",
    slug: 'atya-patya-honoring-indias-traditional-game',
    type: 'successful',
    image: "/Events/Media/Atya-Patya-Honoring-Indias-Traditional-Game.jpg",
    description:
      'Atya Patya, the age-old "Game of Agility," is promoted at SPOCO School to preserve our cultural heritage while instilling teamwork and strategy among students.',
    content: `Atya Patya, the age-old "Game of Agility," is promoted at SPOCO School to preserve our cultural heritage while instilling teamwork and strategy among students.

Achievements:
2016–2017 – First Place, National (Chennai) | First Place, International (Bhutan)
2017–2018 – Second Place, National (Dharwad) | First Place, State (Davanagere)
2018–2019 – Second Place, National (Odisha)
2022–2023 – First Place, National (Haryana)
2023–2024 – Second Place, National (Maharashtra) | Third Place, National (Puducherry)

These consistent wins show how our efforts in reviving traditional games have created champions who now represent us nationally and internationally.`,
  },
  {
    id: 'successful-2',
    title: 'Sepak Takraw – Embracing Global Sports',
    slug: 'sepak-takraw-embracing-global-sports',
    type: 'successful',
    image: '/Events/Successful events/Sepak Takraw – Embracing Global Sports/Media/Sepak Takraw - Embracing Global.jpg',
    description:
      'Sepak Takraw, or "Kick Volleyball," introduces students to agility and international exposure. By bringing this Southeast Asian game into our school, we opened doors to new opportunities.',
    content: `Sepak Takraw, or "Kick Volleyball," introduces students to agility and international exposure. By bringing this Southeast Asian game into our school, we opened doors to new opportunities.

Achievements:
Multiple podium finishes at State Level competitions (Bangalore, Chikmagaluru, Gadag, Bagalkote, Haliyal).
2022–2023 – Third Place, National (Odisha)
2023–2024 – Third Place, National (Davanagere)

From learning a new sport to winning national medals, our students proved that rural talent can excel in global arenas too.`,
  },
  {
    id: 'successful-3',
    title: 'Wrestling – Strength & Grit',
    slug: 'wrestling-strength-and-grit',
    type: 'successful',
    image: '/Events/Successful events/Wrestling – Strength & Grit/Media/Wrestling - Strength and.jpg',
    description:
      'We promote wrestling at SPOCO School to encourage physical strength, discipline, and resilience. Even as a recent addition, wrestling has already given us National-level medalists.',
    content: `We promote wrestling at SPOCO School to encourage physical strength, discipline, and resilience.

Achievements:
2022–2023 – Third Place, National (Odisha)
2023–2024 – Third Place, National (Davanagere)

Even as a recent addition, wrestling has already given us National-level medalists, proving how quickly our students adapt and excel.`,
  },
  {
    id: 'successful-4',
    title: 'Yoga – Wellness for All-Round Development',
    slug: 'yoga-wellness-for-all-round-development',
    type: 'successful',
    image: '/Events/Successful events/Yoga – Wellness for All-Round Development/Media/Yoga - Wellness for All-Round Development.jpg',
    description:
      'Our Yoga events and workshops cultivate balance, mindfulness, and flexibility. While it may not have "medals," yoga contributes to the overall health, concentration, and mental strength of every student.',
    content: `Our Yoga events and workshops cultivate balance, mindfulness, and flexibility. While it may not have "medals," yoga contributes to the overall health, concentration, and mental strength of every student – making it the silent foundation of all sporting success.`,
  },
]

export function getUpcomingEvents(): Event[] {
  return events.filter((event) => event.type === 'upcoming')
}

export function getSuccessfulEvents(): Event[] {
  return events.filter((event) => event.type === 'successful')
}

export function getEventBySlug(slug: string): Event | undefined {
  return events.find((event) => event.slug === slug)
}

