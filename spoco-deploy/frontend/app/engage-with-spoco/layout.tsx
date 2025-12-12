import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'CSR Volunteer Programs for Rural Student Development | SPOCO',
  description: 'CSR volunteer programs for rural students through workshops, mentorship, real-world exposure and industry engagement to build confidence and ambition.',
  keywords: 'CSR volunteer programs for rural students, rural student development, volunteer programs, workshops for students, mentorship programs, industry exposure programs',
}

export default function EngageWithSPOCOLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}








