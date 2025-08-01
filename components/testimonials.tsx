"use client"

import type React from "react"

import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Star, Quote, MapPin, Calendar, ArrowRight, Phone, CheckCircle } from "lucide-react"
import CountUp from "react-countup"
import { useInView } from "react-intersection-observer"
import { useEffect, useState } from "react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"

export default function Testimonials() {
  const [hasAnimated, setHasAnimated] = useState(false)
  const [showQuoteModal, setShowQuoteModal] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [showThankYou, setShowThankYou] = useState(false)

  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  useEffect(() => {
    if (inView && !hasAnimated) {
      setHasAnimated(true)
    }
  }, [inView, hasAnimated])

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

  const testimonials = [
    {
      id: 1,
      name: "Michael Johnson",
      position: "Project Manager",
      company: "Emirates Engineering Group",
      location: "Dubai, UAE",
      image: "/placeholder.svg?height=100&width=100&text=MJ",
      rating: 5,
      testimonial:
        "SquareDetailing exceeded our expectations with their precision and attention to detail. Their 3D modeling capabilities helped us visualize complex architectural elements before construction, saving us both time and costs. The team's professionalism and timely delivery made our Dubai Expo project a tremendous success.",
      projectDuration: "6 months",
      completionDate: "Jan 2024",
    },
    {
      id: 2,
      name: "Sarah Chen",
      position: "Chief Engineer",
      company: "Tata Steel Construction",
      location: "Mumbai, India",
      image: "/placeholder.svg?height=100&width=100&text=SC",
      rating: 5,
      testimonial:
        "Working with SquareDetailing has been a game-changer for our industrial projects. Their expertise in structural steel detailing and use of advanced software like Tekla Structures ensured accurate fabrication drawings. The quality of work and adherence to Indian standards was exceptional.",
      projectDuration: "4 months",
      completionDate: "Mar 2024",
    },
    {
      id: 3,
      name: "David Rodriguez",
      position: "Construction Director",
      company: "Manhattan Steel Corp",
      location: "New York, USA",
      image: "/placeholder.svg?height=100&width=100&text=DR",
      rating: 4,
      testimonial:
        "The connection design services provided by SquareDetailing for our 40-story commercial tower were outstanding. Their understanding of seismic considerations and wind load optimization was impressive. Communication was clear throughout the project, and they delivered exactly what we needed.",
      projectDuration: "8 months",
      completionDate: "Ongoing",
    },
    {
      id: 4,
      name: "Emma Thompson",
      position: "Senior Architect",
      company: "Thames Bridge Consortium",
      location: "London, UK",
      image: "/placeholder.svg?height=100&width=100&text=ET",
      rating: 5,
      testimonial:
        "SquareDetailing's work on our pedestrian bridge project was remarkable. Their ability to handle curved steel elements and integrate architectural lighting requirements into the structural design was impressive. The detailed fabrication drawings were flawless and construction-ready.",
      projectDuration: "5 months",
      completionDate: "Dec 2023",
    },
    {
      id: 5,
      name: "James Wilson",
      position: "Project Coordinator",
      company: "Sydney Sports Infrastructure",
      location: "Sydney, Australia",
      image: "/placeholder.svg?height=100&width=100&text=JW",
      rating: 5,
      testimonial:
        "The stadium roof structure modeling was executed perfectly by SquareDetailing. Their expertise with Rhino 3D and Grasshopper for complex geometries was evident. The retractable elements and tensioning systems were detailed with precision, making our construction process smooth and efficient.",
      projectDuration: "7 months",
      completionDate: "Feb 2024",
    },
    {
      id: 6,
      name: "Maria Garcia",
      position: "Engineering Manager",
      company: "Gulf Coast Petrochemicals",
      location: "Houston, USA",
      image: "/placeholder.svg?height=100&width=100&text=MG",
      rating: 4,
      testimonial:
        "SquareDetailing's comprehensive steel detailing for our petrochemical facility was top-notch. Their understanding of industrial requirements, pipe supports, and safety structures was excellent. The integration with PDMS and attention to safety standards made them our preferred partner.",
      projectDuration: "10 months",
      completionDate: "Apr 2024",
    },
  ]

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        } transition-colors duration-200`}
      />
    ))
  }

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Real feedback from our partners and customers across the globe who trust us with their most critical steel
            detailing projects.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={24}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: ".testimonials-button-next",
              prevEl: ".testimonials-button-prev",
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
            className="testimonials-swiper pb-12"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col">
                  {/* Quote Icon */}
                  <div className="mb-4">
                    <Quote className="w-8 h-8 text-red-500 opacity-50" />
                  </div>

                  {/* Testimonial Text */}
                  <blockquote className="text-gray-600 italic leading-relaxed mb-6 flex-grow">
                    "{testimonial.testimonial}"
                  </blockquote>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    <div className="flex space-x-1 mr-2">{renderStars(testimonial.rating)}</div>
                    <span className="text-sm text-gray-500">({testimonial.rating}/5)</span>
                  </div>

                  {/* Client Information */}
                  <div className="flex items-center mb-4">
                    <div className="relative">
                      <Image
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={64}
                        height={64}
                        className="w-16 h-16 rounded-full object-cover border-2 border-red-600"
                      />
                    </div>
                    <div className="ml-4 flex-grow">
                      <h4 className="text-xl font-semibold text-gray-800">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">
                        {testimonial.position} at {testimonial.company}
                      </p>
                      <div className="flex items-center mt-1 text-xs text-gray-500">
                        <MapPin className="w-3 h-3 mr-1" />
                        <span>{testimonial.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      <span>Duration: {testimonial.projectDuration}</span>
                    </div>
                    <div>
                      <span>Completed: {testimonial.completionDate}</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button 
                    className="group from-red-500 to-red-700 hover:text-white border border-red-600 hover:bg-red-600 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 mt-auto"
                    onClick={() => setShowQuoteModal(true)}
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 z-10">
            <button className="testimonials-button-prev w-12 h-12 bg-white hover:bg-red-600 text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 right-4 z-10">
            <button className="testimonials-button-next w-12 h-12 bg-white hover:bg-red-600 text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 text-center" ref={ref}>
          <div className="bg-gradient-to-r from-red-500 to-red-700 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Join Our Satisfied Clients</h3>
            <p className="text-red-100 mb-6 max-w-2xl mx-auto">
              Experience the same level of excellence and precision that has made us the preferred choice for steel
              detailing projects worldwide.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-300">
                  {hasAnimated ? (
                    <CountUp end={98} suffix="%" duration={2.5} delay={0.2} />
                  ) : (
                    "0%"
                  )}
                </div>
                <div className="text-sm text-orange-200">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-300">
                  {hasAnimated ? (
                    <CountUp end={750} suffix="+" duration={2.5} delay={0.4} />
                  ) : (
                    "0+"
                  )}
                </div>
                <div className="text-sm text-orange-200">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-300">
                  {hasAnimated ? (
                    <CountUp end={25} suffix="+" duration={2.5} delay={0.6} />
                  ) : (
                    "0+"
                  )}
                </div>
                <div className="text-sm text-orange-200">Countries Served</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-300">
                  {hasAnimated ? (
                    <CountUp end={10} suffix="+" duration={2.5} delay={0.8} />
                  ) : (
                    "0+"
                  )}
                </div>
                <div className="text-sm text-orange-200">Years Experience</div>
              </div>
            </div>
            <button 
              className="bg-white text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-300 inline-flex items-center gap-2"
              onClick={() => setShowQuoteModal(true)}
            >
              <span>Start Your Project Today</span>
              <ArrowRight className="w-5 h-5" />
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
        .testimonials-swiper .swiper-pagination-bullet {
          background: #fa2d06;
          opacity: 0.3;
        }
        
        .testimonials-swiper .swiper-pagination-bullet-active {
          opacity: 1;
        }
        
        .testimonials-swiper .swiper-slide {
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
