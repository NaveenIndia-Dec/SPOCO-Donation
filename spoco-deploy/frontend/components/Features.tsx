'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const features = [
  {
    image: encodeURI('/Home Page/Media/Ways to Support SPOCO/Adopt-a-Team.jpg'),
    title: 'Sponsor a Team',
    description: 'Your support transforms ambition into achievement, creating a legacy where both teams & sponsors win',
    link: '/donate/sponsor-a-team',
    linkText: 'Donate Now',
  },
  {
    image: encodeURI('/Home Page/Media/Ways to Support SPOCO/Sponsor-an-Event-at-SPOCO.jpg'),
    title: 'Sponsor an Event',
    description: 'Your sponsorship powers the event & your brand shines with every cheer',
    link: '/donate/sponsor-an-event',
    linkText: 'Apply Now',
  },
  {
    image: encodeURI('/Home Page/Media/Ways to Support SPOCO/Propel an Athlete.jpg'),
    title: 'Propel an Athlete',
    description: 'Sponsor a child, change a life, & be recognized for your support',
    link: '/donate/propel-an-athlete',
    linkText: 'Give Gift',
  },
  {
    image: encodeURI('/Donation Types/Media/Multipurpose stadium.png'),
    title: 'Multi Purpose Stadium',
    description: 'Build world-class infrastructure that transforms training and competition experiences for generations',
    link: '/donate/multi-purpose-stadium',
    linkText: 'Donate Now',
  },
  {
    image: encodeURI('/Donation Types/Media/Encourage a Student.png'),
    title: 'Encourage a Student',
    description: 'Support education, fuel aspirations, and help students achieve their academic and athletic dreams',
    link: '/donate/encourage-a-student',
    linkText: 'Donate Now',
  },
  {
    image: encodeURI('/Donation Types/Media/Turf Ground .png'),
    title: 'Turf Ground',
    description: 'Create professional playing surfaces that enable safe, high-quality training and competitive excellence',
    link: '/donate/turf-ground',
    linkText: 'Donate Now',
  },
]

export default function Features() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Calculate how many slides we need (3 items per slide)
  const itemsPerSlide = 3
  const totalSlides = Math.ceil(features.length / itemsPerSlide)

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
    setIsAutoPlaying(false)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, totalSlides])

  return (
    <section className="pt-0 pb-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary-600">
          Ways to Support SPOCO
        </h2>

        {/* Slider Container */}
        <div className="relative max-w-7xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {/* Generate slides with 3 items each */}
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div key={slideIndex} className="min-w-full px-2">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features
                      .slice(slideIndex * itemsPerSlide, slideIndex * itemsPerSlide + itemsPerSlide)
                      .map((feature, itemIndex) => {
                        const actualIndex = slideIndex * itemsPerSlide + itemIndex
                        return (
                          <Link
                            key={actualIndex}
                            href={feature.link}
                            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer block"
                          >
                            <div className="h-48 md:h-56 relative">
                              <Image
                                src={feature.image}
                                alt={feature.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 33vw"
                              />
                            </div>
                            <div className="p-5 md:p-6">
                              <h3 className="text-xl md:text-2xl font-semibold mb-3 text-center text-gray-900">
                                {feature.title}
                              </h3>
                              <p className="text-gray-700 mb-4 text-center text-sm md:text-base line-clamp-3">
                                {feature.description}
                              </p>
                              <div className="text-center">
                                <span className="text-primary-600 font-semibold hover:underline text-sm md:text-base">
                                  {feature.linkText} →
                                </span>
                              </div>
                            </div>
                          </Link>
                        )
                      })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition z-10"
            aria-label="Previous slide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition z-10"
            aria-label="Next slide"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          {totalSlides > 1 && (
            <div className="flex justify-center mt-8 gap-2">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition ${
                    index === currentIndex ? 'bg-primary-600 w-8' : 'bg-gray-300 w-2'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}








