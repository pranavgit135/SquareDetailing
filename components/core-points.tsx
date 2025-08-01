"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Building, Users, Award, Globe, Phone, CheckCircle } from "lucide-react"
import CountUp from "react-countup"

function useInView(threshold = 0.1) {
  const [isInView, setIsInView] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [threshold])

  return { ref, isInView }
}

export default function CorePoints() {
  const { ref: sectionRef, isInView } = useInView(0.2)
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

  const coreStats = [
    {
      id: 1,
      icon: Building,
      number: 750,
      suffix: "+",
      label: "Projects Delivered",
      description: "Successfully completed projects worldwide",
      delay: 0,
    },
    {
      id: 2,
      icon: Award,
      number: 10,
      suffix: "+",
      label: "Years of Excellence",
      description: "Decade of industry expertise and innovation",
      delay: 200,
    },
    {
      id: 3,
      icon: Users,
      number: 98,
      suffix: "%",
      label: "Client Satisfaction",
      description: "Consistently exceeding client expectations",
      delay: 400,
    },
    {
      id: 4,
      icon: Globe,
      number: 25,
      suffix: "+",
      label: "International Clients",
      description: "Serving clients across multiple continents",
      delay: 600,
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-lime-50 via-white to-gray-50 relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-72 h-72 bg-lime-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-10 right-10 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10" ref={sectionRef}>
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Strengths</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Driving excellence in every project we deliver through proven expertise, innovation, and unwavering
            commitment to quality.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {coreStats.map((stat, index) => (
            <div
              key={stat.id}
              className={`group bg-white rounded-xl shadow-md p-6 text-center transition-all duration-500 hover:shadow-xl hover:scale-105 transform ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: isInView ? `${stat.delay}ms` : "0ms",
              }}
            >
              {/* Icon */}
              <div className="mb-4 flex justify-center">
                <div className="p-3 bg-lime-100 rounded-full group-hover:bg-lime-600 transition-colors duration-300">
                  <stat.icon className="h-8 w-8 text-lime-600 group-hover:text-white transition-colors duration-300" />
                </div>
              </div>

              {/* Animated Number */}
              <div className="mb-2">
                <span className="text-3xl md:text-4xl font-bold text-gray-900 group-hover:text-lime-600 transition-colors duration-300">
                  {isInView ? (
                    <CountUp start={0} end={stat.number} duration={2.5} delay={stat.delay / 1000} separator="," />
                  ) : (
                    "0"
                  )}
                  <span className="text-lime-600">{stat.suffix}</span>
                </span>
              </div>

              {/* Label */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-lime-600 transition-colors duration-300">
                {stat.label}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                {stat.description}
              </p>

              {/* Hover Effect Line */}
              <div className="mt-4 h-1 bg-gradient-to-r from-lime-500 to-red-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </div>
          ))}
        </div>

        {/* Bottom Achievement Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-50 to-blue-300 rounded-2xl p-8 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg width=60 height=60 viewBox=0 0 60 60 xmlns=http://www.w3.org/2000/svg%3E%3Cg fill=none fillRule=evenodd%3E%3Cg fill=%23ffffff fillOpacity=0.1%3E%3Ccircle cx=30 cy=30 r=2/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-black mb-4">Ready to Join Our Success Story?</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto text-lg">
                Experience the difference that comes with working with industry leaders who deliver results that exceed
                expectations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
                  onClick={() => setShowQuoteModal(true)}
                >
                  Start Your Project
                </button>
                <button 
                  className="border-2 border-white text-black px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
                  onClick={() => setShowQuoteModal(true)}
                >
                  View Our Portfolio
                </button>
              </div>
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
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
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
