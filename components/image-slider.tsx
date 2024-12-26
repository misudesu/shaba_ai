'use client'
import { useState } from 'react'
// import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Image from 'next/image';

interface ImageSliderProps {
  images: { url: string; name: string }[]
}

export function ImageSlider({ images }: ImageSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1
    setCurrentIndex(newIndex)
  }

  const goToNext = () => {
    const isLastSlide = currentIndex === images.length - 1
    const newIndex = isLastSlide ? 0 : currentIndex + 1
    setCurrentIndex(newIndex)
  }

  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex)
  }

  return (
    <div className="relative w-full h-64 mb-4">
      <div className="absolute top-0 left-0 w-full h-full">
 
         {/* <video controls     width='100%'
            height='auto'>
            <source src={`${images[currentIndex].url}`} type="video/mp4" />
            <source src={`${images[currentIndex].url}`} type="video/ogg" />
            <p>Your browser does not support HTML video. Please upgrade your browser.</p>
         </video> */}
         {images[currentIndex].name==='Video' ?
         <iframe
        width="100%"
        height="100%"
        src={`${images[currentIndex].url}`}
        title="YouTube video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
      :

<Image
  src={`${images[currentIndex].url}`}
  alt={`${images[currentIndex].name}`}
 layout="fill"
objectFit="cover"
  className="rounded-t-lg"
/>

         }
      
      </div>
      {images.length > 1 && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={goToNext}
            className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full"
          >
            <ChevronRight size={24} />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, slideIndex) => (
              <button
                key={slideIndex}
                onClick={() => goToSlide(slideIndex)}
                className={`w-2 h-2 rounded-full ${
                  currentIndex === slideIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        
        </>
      )}
    </div>
  )
}

