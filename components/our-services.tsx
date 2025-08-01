"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { ArrowRight, Phone, CheckCircle } from "lucide-react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

export default function OurServices() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [showQuoteModal, setShowQuoteModal] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [showThankYou, setShowThankYou] = useState(false)

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would normally send the form data to your backend
    setShowThankYou(true)
    setTimeout(() => {
      setShowQuoteModal(false)
      setShowThankYou(false)
      setCurrentStep(1)
    }, 3000) // Close modal after 3 seconds
  }

  const services = [
    {
      id: 1,
      title: "Structural Steel Detailing",
      description:
        "ESS Detailing offers full suite of Fabrication & Erector support with precision engineering and comprehensive documentation.",
      image: "/placeholder.svg?height=300&width=400&text=Structural+Steel+Detailing",
    },
    {
      id: 2,
      title: "Architectural Steel Detailing",
      description:
        "We provide complete architectural steel modeling and shop drawings with aesthetic design integration and structural integrity.",
      image: "/placeholder.svg?height=300&width=400&text=Architectural+Steel+Detailing",
    },
    {
      id: 3,
      title: "Stair and Rail Detailing",
      description:
        "Expertise in curved and elliptical staircases and custom rails with complex geometries and safety compliance.",
      image: "/placeholder.svg?height=300&width=400&text=Stair+and+Rail+Detailing",
    },
    {
      id: 4,
      title: "Connection Design",
      description:
        "Advanced connection design services ensuring structural integrity and code compliance for all steel connections.",
      image: "/placeholder.svg?height=300&width=400&text=Connection+Design",
    },
    {
      id: 5,
      title: "3D Modeling Services",
      description:
        "Comprehensive 3D modeling using latest software for visualization, clash detection, and project coordination.",
      image: "/placeholder.svg?height=300&width=400&text=3D+Modeling+Services",
    },
    {
      id: 6,
      title: "Shop Drawing Services",
      description:
        "Detailed shop drawings and fabrication drawings with precise dimensions and material specifications.",
      image: "/placeholder.svg?height=300&width=400&text=Shop+Drawing+Services",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive steel detailing solutions tailored to meet your project requirements with precision and
            excellence.
          </p>
        </div>

        {/* Services Carousel */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={24}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: ".services-button-next",
              prevEl: ".services-button-prev",
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              320: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="services-swiper pb-12"
          >
            {services.map((service, index) => (
              <SwiperSlide key={service.id}>
                <div
                  className={`group relative bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl ${
                    hoveredCard === service.id ? "h-[28rem]" : "h-96"
                  }`}
                  onMouseEnter={() => setHoveredCard(service.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Image Section (70% height when not hovered, 50% when hovered) */}
                  <div className={`relative overflow-hidden transition-all duration-300 ${
                    hoveredCard === service.id ? "h-[50%]" : "h-[70%]"
                  }`}>
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  {/* Title Section (30% height when not hovered, 50% when hovered) */}
                  <div className={`flex flex-col items-center justify-center p-4 transition-all duration-300 ${
                    hoveredCard === service.id ? "h-[50%]" : "h-[30%]"
                  }`}>
                    <h3 className="text-lg font-bold text-gray-900 text-center group-hover:text-red-600 transition-colors duration-300 mb-2">
                      {service.title}
                    </h3>
                    
                    {/* Hover Content - appears below title within card */}
                    <div
                      className={`transition-all duration-300 ${
                        hoveredCard === service.id ? "opacity-100 max-h-32" : "opacity-0 max-h-0 overflow-hidden"
                      }`}
                    >
                      <p className="text-sm text-gray-600 mb-4 leading-relaxed">{service.description}</p>

                      {/* CTA Buttons */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button 
                          className="group/btn bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 text-sm"
                          onClick={() => setShowQuoteModal(true)}
                        >
                          <Phone className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                          Get a Quote
                        </button>
                        <button className="border border-red-500 text-red-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 text-sm">
                          Learn More
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 z-10">
            <button className="services-button-prev w-12 h-12 bg-white hover:bg-red-600 text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 right-4 z-10">
            <button className="services-button-next w-12 h-12 bg-white hover:bg-red-600 text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-red-500 to-red-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Need a Custom Solution?</h3>
            <p className="text-orange-100 mb-6 max-w-2xl mx-auto">
              Our expert team can develop tailored detailing solutions for your unique project requirements.
            </p>
            <button 
              className="bg-white text-red-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center gap-2"
              onClick={() => setShowQuoteModal(true)}
            >
              <Phone className="w-5 h-5" />
              Contact Our Experts
            </button>
          </div>
        </div>
      </div>

      {/* Quote Request Modal */}
      {showQuoteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Request a Quote</h3>
                  <p className="text-gray-600 mt-1">Get a custom quote for your steel detailing project</p>
                </div>
                <button
                  onClick={() => setShowQuoteModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleFormSubmit}>
              <div className="p-4 sm:p-6">
                {/* Step Indicator */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">Step {currentStep} of 3</span>
                    <span className="text-sm text-gray-500">{Math.round((currentStep / 3) * 100)}% Complete</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-red-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(currentStep / 3) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Step 1: Personal Information */}
                  {currentStep === 1 && (
                    <div className="space-y-4 animate-fade-in">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                          <input
                            type="text"
                            required
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors"
                            placeholder="John"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                          <input
                            type="text"
                            required
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors"
                            placeholder="Doe"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                          <input
                            type="email"
                            required
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors"
                            placeholder="john@company.com"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                          <input
                            type="tel"
                            required
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                        <input
                          type="text"
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors"
                          placeholder="Your Company Ltd."
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Project Details */}
                  {currentStep === 2 && (
                    <div className="space-y-4 animate-fade-in">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Project Details</h4>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Project Type *</label>
                        <select
                          required
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors"
                        >
                          <option value="">Select project type</option>
                          <option value="structural-steel">Structural Steel Detailing</option>
                          <option value="architectural-steel">Architectural Steel Detailing</option>
                          <option value="connection-design">Connection Design</option>
                          <option value="3d-modeling">3D Modeling Services</option>
                          <option value="shop-drawings">Shop Drawing Services</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Project Location</label>
                          <input
                            type="text"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors"
                            placeholder="City, Country"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Budget Range</label>
                          <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors">
                            <option value="">Select budget</option>
                            <option value="under-10k">Under $10,000</option>
                            <option value="10k-25k">$10,000 - $25,000</option>
                            <option value="25k-50k">$25,000 - $50,000</option>
                            <option value="50k-100k">$50,000 - $100,000</option>
                            <option value="over-100k">Over $100,000</option>
                            <option value="discuss">Prefer to discuss</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                          <input
                            type="date"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Completion Date</label>
                          <input
                            type="date"
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Requirements & Contact */}
                  {currentStep === 3 && (
                    <div className="space-y-4 animate-fade-in">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Requirements & Contact</h4>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Project Description *</label>
                        <textarea
                          required
                          rows={3}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-red-600 transition-colors resize-none"
                          placeholder="Describe your project requirements..."
                        ></textarea>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Contact Method</label>
                        <div className="flex flex-wrap gap-3">
                          <label className="flex items-center">
                            <input type="radio" name="contact-method" value="email" className="mr-2 text-red-600" />
                            <span className="text-sm">Email</span>
                          </label>
                          <label className="flex items-center">
                            <input type="radio" name="contact-method" value="phone" className="mr-2 text-red-600" />
                            <span className="text-sm">Phone</span>
                          </label>
                          <label className="flex items-center">
                            <input type="radio" name="contact-method" value="video" className="mr-2 text-red-600" />
                            <span className="text-sm">Video Call</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Thank You Message */}
              {showThankYou && (
                <div className="absolute inset-0 bg-white rounded-2xl flex items-center justify-center z-10">
                  <div className="text-center p-8">
                    <div className="mb-6">
                      <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                      <p className="text-gray-600 mb-4">Your quote request has been submitted successfully.</p>
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                        <p className="text-sm text-green-800">
                          <strong>What happens next?</strong>
                        </p>
                        <ul className="text-sm text-green-700 mt-2 space-y-1">
                          <li>• Our team will review your requirements</li>
                          <li>• We'll prepare a detailed quote within 24 hours</li>
                          <li>• You'll receive it via your preferred contact method</li>
                        </ul>
                      </div>
                      <p className="text-sm text-gray-500">This window will close automatically in a few seconds...</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Modal Footer */}
              <div className="p-4 sm:p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
                <div className="flex flex-col sm:flex-row gap-3 justify-between">
                  <div className="flex gap-2">
                    {currentStep > 1 && (
                      <button
                        onClick={() => setCurrentStep(currentStep - 1)}
                        className="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
                      >
                        Previous
                      </button>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowQuoteModal(false)}
                      className="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
                    >
                      Cancel
                    </button>

                    {currentStep < 3 ? (
                      <button
                        onClick={() => setCurrentStep(currentStep + 1)}
                        className="px-4 py-2 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium"
                      >
                        Next Step
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="px-4 py-2 text-sm bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium flex items-center gap-2"
                      >
                        <Phone className="w-4 h-4" />
                        Submit Request
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-xs text-gray-500 mt-3 text-center">
                  We'll review your request and get back to you within 24 hours.
                </p>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx global>{`
        .services-swiper .swiper-pagination-bullet {
      
          background: #fa2d06;
          opacity: 0.3;
        }
        
        .services-swiper .swiper-pagination-bullet-active {
          opacity: 1;
        }
        
        .services-swiper .swiper-slide {
          height: auto;
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease-in-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
