"use client"

import type React from "react"

import Image from "next/image"
import { Swiper, SwiperSlide } from "swiper/react"
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { MapPin, Calendar, Building, Users, CheckCircle, Clock, Eye, Phone } from "lucide-react"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { useState } from "react"

export default function ProjectSlider() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const [clickedProject, setClickedProject] = useState<number | null>(null)
  const [showQuoteModal, setShowQuoteModal] = useState(false)
  const [selectedProject, setSelectedProject] = useState<any>(null)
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

  const projects = [
    {
      id: 1,
      title: "Architectural Steel Detailing – Dubai Expo",
      image: "/placeholder.svg?height=300&width=400&text=Dubai+Expo+Project",
      location: "Dubai, UAE",
      category: "Architectural Steel",
      completionDate: "Jan 2024",
      description:
        "Detailed 3D modeling and connection design for a large-scale architectural steel project featuring complex geometries and innovative structural solutions.",
      technologies: ["Tekla Structures", "SDS/2", "Revit"],
      client: "Emirates Engineering Group",
      status: "Completed",
      isCompleted: true,
    },
    {
      id: 2,
      title: "Industrial Complex Steel Framework",
      image: "/placeholder.svg?height=300&width=400&text=Industrial+Complex",
      location: "Mumbai, India",
      category: "Structural Steel Detailing",
      completionDate: "Mar 2024",
      description:
        "Comprehensive structural steel detailing for a multi-story industrial facility including fabrication drawings and erection sequences.",
      technologies: ["Tekla Structures", "AutoCAD", "STAAD Pro"],
      client: "Tata Steel Construction",
      status: "Completed",
      isCompleted: true,
    },
    {
      id: 3,
      title: "Commercial Tower Connection Design",
      image: "/placeholder.svg?height=300&width=400&text=Commercial+Tower",
      location: "New York, USA",
      category: "Connection Design",
      completionDate: "Ongoing",
      description:
        "Advanced connection design and analysis for a 40-story commercial tower with seismic considerations and wind load optimization.",
      technologies: ["Tekla Structures", "RAM Connection", "ETABS"],
      client: "Manhattan Steel Corp",
      status: "Ongoing",
      isCompleted: false,
    },
    {
      id: 4,
      title: "Bridge Steel Detailing Project",
      image: "/placeholder.svg?height=300&width=400&text=Bridge+Project",
      location: "London, UK",
      category: "Bridge Engineering",
      completionDate: "Dec 2023",
      description:
        "Detailed steel fabrication drawings for a pedestrian bridge featuring curved steel elements and architectural lighting integration.",
      technologies: ["Tekla Structures", "MicroStation", "Bentley LEAP"],
      client: "Thames Bridge Consortium",
      status: "Completed",
      isCompleted: true,
    },
    {
      id: 5,
      title: "Stadium Roof Structure Modeling",
      image: "/placeholder.svg?height=300&width=400&text=Stadium+Roof",
      location: "Sydney, Australia",
      category: "Architectural Steel",
      completionDate: "Feb 2024",
      description:
        "3D modeling and shop drawing preparation for a complex stadium roof structure with retractable elements and advanced tensioning systems.",
      technologies: ["Tekla Structures", "Rhino 3D", "Grasshopper"],
      client: "Sydney Sports Infrastructure",
      status: "Completed",
      isCompleted: true,
    },
    {
      id: 6,
      title: "Petrochemical Plant Steel Framework",
      image: "/placeholder.svg?height=300&width=400&text=Petrochemical+Plant",
      location: "Houston, USA",
      category: "Industrial Steel",
      completionDate: "Apr 2024",
      description:
        "Comprehensive steel detailing for petrochemical processing facility including pipe supports, equipment platforms, and safety structures.",
      technologies: ["Tekla Structures", "PDMS", "AutoCAD Plant 3D"],
      client: "Gulf Coast Petrochemicals",
      status: "Ongoing",
      isCompleted: false,
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Projects</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore some of our best work in steel detailing, modeling, and engineering design across diverse industries
            and global locations.
          </p>
        </div>

        {/* Projects Slider */}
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
              nextEl: ".projects-button-next",
              prevEl: ".projects-button-prev",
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
              1280: {
                slidesPerView: 3,
              },
            }}
            className="projects-swiper pb-20"
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                <div className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                  hoveredProject === project.id || clickedProject === project.id ? "h-[30rem]" : "h-[28rem]"
                }`}>
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-300 hover:scale-110"
                    />
                    {/* Status Badge */}
                    <div className="absolute top-4 right-4">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                          project.isCompleted ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {project.isCompleted ? <CheckCircle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div
                    className="p-6 flex flex-col h-full relative overflow-hidden cursor-pointer"
                    onMouseEnter={() => setHoveredProject(project.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                    onClick={() => setClickedProject(clickedProject === project.id ? null : project.id)}
                  >
                    {/* Always Visible Content */}
                    <div
                      className={`transition-all duration-300 ${hoveredProject === project.id || clickedProject === project.id ? "opacity-50 transform -translate-y-2" : "opacity-100"}`}
                    >
                      {/* Project Title */}
                      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{project.title}</h3>

                      {/* Project Details */}
                      <div className="space-y-2 mb-4">
                        {/* Location */}
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4 text-blue-500" />
                          <span>{project.location}</span>
                        </div>

                        {/* Category */}
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Building className="w-4 h-4 text-green-500" />
                          <span>{project.category}</span>
                        </div>

                        {/* Completion Date */}
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="w-4 h-4 text-purple-500" />
                          <span>{project.completionDate}</span>
                        </div>

                        {/* Client */}
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Users className="w-4 h-4 text-orange-500" />
                          <span>{project.client}</span>
                        </div>
                      </div>
                    </div>

                    {/* Hover/Click Revealed Content */}
                    <div
                      className={`absolute inset-0 p-6 bg-white flex flex-col justify-start pt-8 transition-all duration-300 ${
                        hoveredProject === project.id || clickedProject === project.id ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full"
                      }`}
                    >
                      {/* Description */}
                      <p className="text-sm text-gray-600 mb-4 leading-relaxed">{project.description}</p>

                      {/* Technologies */}
                      <div className="mb-6">
                        <h4 className="text-xs font-semibold text-gray-700 mb-2">Technologies Used:</h4>
                        <div className="flex flex-wrap gap-1">
                          {project.technologies.map((tech, index) => (
                            <span
                              key={index}
                              className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* CTA Buttons */}
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 text-sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedProject(project)
                            setShowQuoteModal(true)
                          }}
                        >
                          <Phone className="w-4 h-4" />
                          Get a Quote
                        </button>
                        <button className="flex-1 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 text-sm">
                          <Eye className="w-4 h-4" />
                          View Project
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
            <button className="projects-button-prev w-12 h-12 bg-white hover:bg-red-600 text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 right-4 z-10">
            <button className="projects-button-next w-12 h-12 bg-white hover:bg-red-600 text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>



        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Have a Project in Mind?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Let's discuss how we can bring your steel detailing project to life with our proven expertise and
              cutting-edge technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold transition-colors duration-300 inline-flex items-center gap-2"
                onClick={() => setShowQuoteModal(true)}
              >
                <Phone className="w-5 h-5" />
                Start Your Project
              </button>
              <button 
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3 rounded-full font-semibold transition-all duration-300"
                onClick={() => setShowQuoteModal(true)}
              >
                View All Projects
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .projects-swiper .swiper-pagination-bullet {
          background: #fa2d06;
          opacity: 0.3;
        }
        
        .projects-swiper .swiper-pagination-bullet-active {
          opacity: 1;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .animate-fade-in {
          animation: fadeIn 0.3s ease-in-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      {/* Quote Request Modal */}
      {showQuoteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">Request a Quote</h3>
                  <p className="text-gray-600 mt-1">
                    {selectedProject ? `For: ${selectedProject.title}` : "Get a custom quote for your project"}
                  </p>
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

              <form className="space-y-4" onSubmit={handleFormSubmit}>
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

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Attach Files (Optional)</label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-red-600 transition-colors">
                        <input type="file" multiple className="hidden" id="file-upload" />
                        <label htmlFor="file-upload" className="cursor-pointer">
                          <div className="text-gray-600">
                            <svg
                              className="mx-auto h-8 w-8 text-gray-400 mb-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                              />
                            </svg>
                            <p className="text-xs">Upload files (PDF, DWG, JPG, PNG)</p>
                          </div>
                        </label>
                      </div>
                    </div>
                  </div>
                )}
              </form>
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
          </div>
        </div>
      )}
    </section>
  )
}
