'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { FiX } from 'react-icons/fi'

// Static fallback gallery images data organized by new categories
const staticGalleryImages = [
  {
    id: 1,
    category: 'Cycling Gallery',
    images: [
      '/Gallery/Cycling Gallery/Cycling-Training-Session-SPOCO.png',
      '/Gallery/Cycling Gallery/Cycling-Practice-Ground-SPOCO.png',
      '/Gallery/Cycling Gallery/Cycling-Championship-Preparation.png',
      '/Gallery/Cycling Gallery/Cycling-Team-Practice.png',
      '/Gallery/Cycling Gallery/Cycling-Road-Training.png',
      '/Gallery/Cycling Gallery/Cycling-Team-Building.png',
      '/Gallery/Cycling Gallery/Cycling-Championship-Event.png',
      '/Gallery/Cycling Gallery/Cycling-Athletes-Practice.png',
      '/Gallery/Cycling Gallery/Cycling-National-Championship-Preparation.png',
      '/Gallery/Cycling Gallery/Cycling-Race-Day-Preparation.png',
      '/Gallery/Cycling Gallery/Cycling-Championship-Venue.png',
      '/Gallery/Cycling Gallery/Cycling-National-Event.png',
      '/Gallery/Cycling Gallery/Cycling-Road-Championship.png',
      '/Gallery/Cycling Gallery/Cycling-Athletes-in-Action.png',
      '/Gallery/Cycling Gallery/Cycling-Championship-Celebration.png',
      '/Gallery/Cycling Gallery/Cycling-Team-Victory.png',
      '/Gallery/Cycling Gallery/Cycling-Championship-Moment.png',
      '/Gallery/Cycling Gallery/Cycling-SPOCO-Achievement.png',
    ],
    titles: [
      'Cycling Training Session at SPOCO',
      'Cycling Practice Ground at SPOCO',
      'Cycling Championship Preparation',
      'Cycling Team Practice Session',
      'Cycling Road Training',
      'Cycling Team Building Activity',
      'Cycling Championship Event',
      'Cycling Athletes in Practice',
      'Cycling National Championship Preparation',
      'Cycling Race Day Preparation',
      'Cycling Championship Venue',
      'Cycling National Event',
      'Cycling Road Championship',
      'Cycling Athletes in Action',
      'Cycling Championship Celebration',
      'Cycling Team Victory',
      'Cycling Championship Moment',
      'Cycling SPOCO Achievement',
    ],
  },
  {
    id: 2,
    category: 'Infrastructure Gallery',
    images: [
      '/Gallery/Infra gallery/Physics-Lab-at-Sports-School-SPOCO.jpg',
      '/Gallery/Infra gallery/Biology-Lab-at-SPOCO.jpg',
      '/Gallery/Infra gallery/Library-at-SPOCO.jpg',
      '/Gallery/Infra gallery/Sports-School-Chandargi.jpg',
      '/Gallery/Infra gallery/Chemistry-Labs-at-Sports-School-Chandargi.jpg',
      '/Gallery/Infra gallery/Assembly-at-Sports-School-SPOCO.jpg',
      '/Gallery/Infra gallery/Sports-School-Chandargi-Full-Infrastructure.jpg',
      '/Gallery/Infra gallery/Assembly-at-Sports-School.jpg',
      '/Gallery/Infra gallery/Sports-Ground-at-SPOCO.jpg',
      '/Gallery/Infra gallery/School-at-Chandargi-SPOCO.jpg',
      '/Gallery/Infra gallery/Hostel-at-Sports-School-Chandargi.jpg',
      '/Gallery/Infra gallery/Library-Building-at-SPOCO.jpg',
      '/Gallery/Infra gallery/Assembly-at-SPOCO.jpg',
      '/Gallery/Infra gallery/Library-and-Dining-Hall-at-Sports-School.jpg',
      '/Gallery/Infra gallery/Office-at-SPOCO.jpg',
    ],
    titles: [
      'Physics Lab at Sports School SPOCO',
      'Biology Lab at SPOCO',
      'Library at SPOCO',
      'Sports School Chandargi',
      'Chemistry Labs at Sports School Chandargi',
      'Assembly at Sports School SPOCO',
      'Sports School Chandargi Full Infrastructure',
      'Assembly at Sports School',
      'Sports Ground at SPOCO',
      'School at Chandargi SPOCO',
      'Hostel at Sports School Chandargi',
      'Library Building at SPOCO',
      'Assembly at SPOCO',
      'Library and Dining Hall at Sports School',
      'Office at SPOCO',
    ],
  },
  {
    id: 3,
    category: 'Achievements Gallery',
    images: [
      '/Gallery/Achievements gallery/Adopt-a-Team.jpg',
      '/Gallery/Achievements gallery/STATE-LEVEL-KHO-KHO-CHAMPIONSHIP.jpg',
      '/Gallery/Achievements gallery/Sports-School-Student-in-top-news.jpg',
      '/Gallery/Achievements gallery/Somshekhar-Padukare-article-in-the-news-paper.jpg',
      '/Gallery/Achievements gallery/Sepak-Tekraw-National-Level-Selection-article-in-Vijay-Karnataka-Paper.jpg',
      '/Gallery/Achievements gallery/S-Bharat-Award-Ceremony.jpg',
      '/Gallery/Achievements gallery/National-Level-Junior-Atya-Patya-Chamionship.jpg',
      '/Gallery/Achievements gallery/National-Level-Atya-Patya-Runner-up.jpg',
      '/Gallery/Achievements gallery/National-Level-Atya-Patya-Junior-Level-Chamionship-3rd-Place.jpg',
      '/Gallery/Achievements gallery/Mini-olympic-wrestling.jpg',
      '/Gallery/Achievements gallery/Kumar-Honnappa-State-Level-Cycling-Chamionship.jpg',
      '/Gallery/Achievements gallery/HOCKEY-CHAMPIONS.jpg',
      '/Gallery/Achievements gallery/Atya-Patya-Karnataka-Championship.jpg',
      '/Gallery/Achievements gallery/Atya-Patya-Championship.jpg',
      '/Gallery/Achievements gallery/At-Cycling-Championship-Honnappa-won-silver-medal.jpg',
    ],
    titles: [
      'Sponsor a Team Achievement',
      'State Level Kho-Kho Championship',
      'Sports School Student in Top News',
      'Somshekhar Padukare Article in News Paper',
      'Sepak Takraw National Level Selection Article in Vijay Karnataka Paper',
      'Bharat Award Ceremony',
      'National Level Junior Atya Patya Championship',
      'National Level Atya Patya Runner-up',
      'National Level Atya Patya Junior Level Championship 3rd Place',
      'Mini Olympic Wrestling',
      'Kumar Honnappa State Level Cycling Championship',
      'Hockey Champions',
      'Atya Patya Karnataka Championship',
      'Atya Patya Championship',
      'Cycling Championship - Honnappa Won Silver Medal',
    ],
  },
]

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<{
    src: string
    title: string
  } | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [galleryImages, setGalleryImages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchGallery() {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'
        const response = await fetch(`${apiUrl}/v1/gallery`, {
          cache: 'no-store',
        })
        
        if (response.ok) {
          const apiGallery = await response.json()
          if (Array.isArray(apiGallery) && apiGallery.length > 0) {
            setGalleryImages(apiGallery)
            setLoading(false)
            return
          }
        }
      } catch (error) {
        console.error('Error fetching gallery from API:', error)
      }
      
      // Fallback to static data
      setGalleryImages(staticGalleryImages)
      setLoading(false)
    }
    
    fetchGallery()
  }, [])

  const allImages = galleryImages.flatMap((section: any) =>
    section.images.map((img: string, idx: number) => ({
      src: img,
      title: section.titles[idx] || 'Gallery Image',
      category: section.category,
    }))
  )

  const filteredImages =
    selectedCategory === 'All'
      ? allImages
      : allImages.filter((img) => {
          const section = galleryImages.find((s: any) => s.category === selectedCategory)
          return section?.images.includes(img.src)
        })

  const categories = ['All', ...galleryImages.map((g: any) => g.category)]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <p className="text-gray-600">Loading gallery...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-4 text-primary-600">Gallery & Media</h1>
        <p className="text-center text-gray-600 mb-12">
          Celebrating our achievements, events, and moments of excellence
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full transition ${
                selectedCategory === category
                  ? 'bg-gradient-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={index}
              className="relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition cursor-pointer group"
              onClick={() => setSelectedImage({ src: image.src, title: image.title })}
            >
              <div className="aspect-square relative overflow-hidden">
                <Image
                  src={encodeURI(image.src)}
                  alt={image.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition" />
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-gray-800 line-clamp-2">
                  {image.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No images found in this category.</p>
          </div>
        )}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh] w-full">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10 bg-black bg-opacity-50 rounded-full p-2"
            >
              <FiX size={24} />
            </button>
            <div className="relative w-full h-[80vh]">
              <Image
                src={encodeURI(selectedImage.src)}
                alt={selectedImage.title}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
            <p className="text-white text-center mt-4 text-lg">{selectedImage.title}</p>
          </div>
        </div>
      )}
    </div>
  )
}








