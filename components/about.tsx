"use client"

import { useState, useEffect, useRef } from "react"
import { CheckCircle } from "lucide-react"
import Image from "next/image"

function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * end))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, end, duration])

  return { count, ref }
}

export default function About() {
  const [isImageHovered, setIsImageHovered] = useState(false)
  const features = [
    "Expert Engineering Team",
    "Precision CAD Drafting",
    "Quality Assurance",
    "Timely Project Delivery",
    "Cost-Effective Solutions",
    "Industry Compliance",
  ]

  const projectsCount = useCountUp(500, 2000)
  const experienceCount = useCountUp(15, 1500)

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">About SquareDetailing</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                With years of experience in the industry, SquareDetailing has established itself as a trusted partner
                for comprehensive engineering and architectural detailing services. We combine technical expertise with
                innovative solutions to deliver exceptional results that exceed client expectations.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3 group">
                  <CheckCircle className="h-5 w-5 text-lime-500 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" />
                  <span className="text-gray-700 group-hover:text-black transition-colors duration-200">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Image and Mission Card */}
          <div className="space-y-8">
            {/* Image Card with Hover Effect */}
            <div
              className="relative group cursor-pointer"
              onMouseEnter={() => setIsImageHovered(true)}
              onMouseLeave={() => setIsImageHovered(false)}
            >
              <div className="relative overflow-hidden rounded-xl border border-gray-200 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl">
                <Image
                  src="/placeholder.svg?height=400&width=500&text=About+SquareDetailing"
                  alt="About SquareDetailing - Our team and workspace"
                  width={500}
                  height={400}
                  className="w-full h-64 md:h-80 object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
                />

                {/* Hover Overlay */}
                <div
                  className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-300 ease-in-out ${
                    isImageHovered ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <div className="text-center text-white transform transition-transform duration-300 ease-in-out">
                    <h3 className="text-xl font-semibold mb-2">Discover More</h3>
                    <p className="text-sm text-gray-200">Learn about our journey and expertise</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Our Mission Card */}
            <div className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl p-8 text-white shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold mb-4 flex items-center">
                <span className="w-2 h-8 bg-lime-400 rounded-full mr-3"></span>
                Our Mission
              </h3>
              <p className="text-red-100 leading-relaxed">
                To provide world-class detailing services that exceed client expectations through innovation, precision,
                and unwavering commitment to quality. We strive to be the preferred partner for engineering solutions
                that build the future.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 mt-6 pt-6 border-t border-red-500">
                <div className="text-center" ref={projectsCount.ref}>
                  <div className="text-2xl font-bold text-white">{projectsCount.count}+</div>
                  <div className="text-sm text-red-200">Projects Completed</div>
                </div>
                <div className="text-center" ref={experienceCount.ref}>
                  <div className="text-2xl font-bold text-white">{experienceCount.count}+</div>
                  <div className="text-sm text-red-200">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
