"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Phone, CheckCircle } from "lucide-react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

export default function Benefits() {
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

  const benefits = [
    {
      icon: "✅",
      title: "27+ Years of Experience in Steel Detailing",
      description:
        "Decades of proven expertise in structural steel detailing and engineering solutions across diverse industries worldwide.",
    },
    {
      icon: "🌍",
      title: "Global Client Focus with Timely Delivery",
      description:
        "Serving clients worldwide with 24/7 support and understanding of international building codes and standards.",
    },
    {
      icon: "🏗️",
      title: "3D Modeling with Industry-Leading Tools",
      description:
        "Cutting-edge technology including Tekla, AutoCAD, and Revit for superior visualization and accuracy.",
    },
    {
      icon: "💰",
      title: "Cost-Effective and Resource-Optimized Services",
      description:
        "Optimized workflows and efficient project management ensuring timely delivery within budget constraints.",
    },
    {
      icon: "📐",
      title: "Precision CAD Drafting and Compliance",
      description:
        "Meticulous attention to detail ensuring zero-error deliverables with industry-leading quality standards.",
    },
    {
      icon: "🚀",
      title: "Innovation-Led Detailing Solutions",
      description:
        "Latest industry innovations combined with strict adherence to safety regulations and building codes.",
    },
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose SquareDetailing?</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Delivering precision, speed, and quality for global steel detailing needs.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="animate-fade-in-up">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={24}
            loop={true}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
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
            className="benefits-swiper"
          >
            {benefits.map((benefit, index) => (
              <SwiperSlide key={index}>
                <Card className="group bg-white hover:bg-red-50 border-0 hover:shadow-2xl transition-all duration-300 ease-in-out hover:scale-105 cursor-pointer h-full">
                  <CardContent className="p-6 text-center h-full flex flex-col">
                    {/* Icon */}
                    <div className="mb-4 flex justify-center">
                      <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                        {benefit.icon}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-red-600 transition-colors duration-300">
                      {benefit.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300 flex-grow">
                      {benefit.description}
                    </p>

                    {/* Learn More Link */}
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-red-600 font-medium text-sm hover:text-red-800 cursor-pointer">
                        Learn More →
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <div className="flex justify-center items-center mt-8 space-x-4">
            <button className="swiper-button-prev-custom w-12 h-12 bg-red-500 hover:bg-red-700 text-white rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="swiper-button-next-custom w-12 h-12 bg-red-600 hover:bg-red-700 text-white rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Experience the Difference?</h3>
            <p className="text-red-100 mb-6 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who trust SquareDetailing for their most critical projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300"
                onClick={() => setShowQuoteModal(true)}
              >
                Start Your Project
              </button>
              <button 
                className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
                onClick={() => setShowQuoteModal(true)}
              >
                Schedule Consultation
              </button>
            </div>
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
        .animate-fade-in {
          animation: fadeIn 1s ease-in-out;
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 1s ease-in-out 0.3s both;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fadeInUp {
          from { 
            opacity: 0; 
            transform: translateY(30px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .benefits-swiper .swiper-pagination-bullet {
          background: #fa2d06;
          opacity: 0.3;
        }
        
        .benefits-swiper .swiper-pagination-bullet-active {
          opacity: 1;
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
