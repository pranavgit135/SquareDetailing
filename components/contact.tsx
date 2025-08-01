"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Upload, X } from "lucide-react"
import { useState, useRef } from "react"

export default function Contact() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error', message: string } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setSelectedFiles(prev => [...prev, ...files])
  }

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage(null)

    try {
      // Basic form validation
      const form = e.currentTarget
      const formData = new FormData(form)
      
      // Check if required fields are filled
      const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'projectType', 'message']
      const missingFields = requiredFields.filter(field => !formData.get(field))
      
      if (missingFields.length > 0) {
        throw new Error(`Please fill in all required fields: ${missingFields.join(', ')}`)
      }
      
      // Validate email format
      const email = formData.get('email') as string
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(email)) {
        throw new Error('Please enter a valid email address')
      }
      
      // Add selected files to formData
      selectedFiles.forEach((file, index) => {
        formData.append(`file-${index}`, file)
      })

      // Simulate API call with proper error handling
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Simulate successful submission (you can replace this with actual API call)
          const success = Math.random() > 0.2 // 80% success rate for demo
          if (success) {
            resolve(true)
          } else {
            reject(new Error('Network error'))
          }
        }, 1500)
      })
      
      // Log form data (replace with actual API call)
      const formDataObj = Object.fromEntries(formData.entries())
      console.log("Form submitted:", formDataObj)
      console.log("Selected files:", selectedFiles.map(f => f.name))
      
      setSubmitMessage({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.'
      })
      
      // Reset form
      form.reset()
      setSelectedFiles([])
      
      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubmitMessage(null)
      }, 5000)
      
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitMessage({
        type: 'error',
        message: error instanceof Error ? error.message : 'Something went wrong. Please try again or contact us directly.'
      })
      
      // Clear error message after 5 seconds
      setTimeout(() => {
        setSubmitMessage(null)
      }, 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ready to start your project? Contact us today for a consultation and let's discuss how we can help bring
            your vision to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 p-8">
              <form
                className="space-y-6"
                onSubmit={handleSubmit}
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <Input
                      name="firstName"
                      placeholder="First Name"
                      required
                      className="peer shadow-sm border-gray-300 focus:border-red-600 focus:ring-red-600 transition-all duration-300 hover:shadow-md"
                    />
                    <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-600 opacity-0 peer-focus:opacity-100 transition-opacity duration-200">
                      First Name *
                    </label>
                  </div>
                  <div className="relative">
                    <Input
                      name="lastName"
                      placeholder="Last Name"
                      required
                      className="peer shadow-sm border-gray-300 focus:border-red-600 focus:ring-red-600 transition-all duration-300 hover:shadow-md"
                    />
                    <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-600 opacity-0 peer-focus:opacity-100 transition-opacity duration-200">
                      Last Name *
                    </label>
                  </div>
                </div>

                <div className="relative">
                  <Input
                    name="email"
                    placeholder="Email Address"
                    type="email"
                    required
                    className="peer shadow-sm border-gray-300 focus:border-red-600 focus:ring-red-600 transition-all duration-300 hover:shadow-md"
                  />
                  <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-600 opacity-0 peer-focus:opacity-100 transition-opacity duration-200">
                    Email Address *
                  </label>
                </div>

                <div className="relative">
                  <Input
                    name="phone"
                    placeholder="Phone Number"
                    type="tel"
                    required
                    pattern="[+]?[0-9\s\-$$$$]+"
                    className="peer shadow-sm border-gray-300 focus:border-red-600 focus:ring-red-600 transition-all duration-300 hover:shadow-md"
                  />
                  <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-600 opacity-0 peer-focus:opacity-100 transition-opacity duration-200">
                    Phone Number *
                  </label>
                </div>

                <div className="relative">
                  <select
                    name="projectType"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:border-red-600 focus:ring-red-600 transition-all duration-300 hover:shadow-md bg-white"
                  >
                    <option value="">Select Project Type</option>
                    <option value="structural-steel">Structural Steel Detailing</option>
                    <option value="architectural-steel">Architectural Steel Detailing</option>
                    <option value="connection-design">Connection Design</option>
                    <option value="3d-modeling">3D Modeling Services</option>
                    <option value="shop-drawings">Shop Drawing Services</option>
                    <option value="other">Other</option>
                  </select>
                  <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-600">Project Type *</label>
                </div>

                <div className="relative">
                  <Textarea
                    name="message"
                    placeholder="Tell us about your project..."
                    rows={4}
                    required
                    className="peer shadow-sm border-gray-300 focus:border-red-600 focus:ring-red-600 transition-all duration-300 hover:shadow-md resize-none"
                  />
                  <label className="absolute -top-2 left-3 bg-white px-1 text-xs text-gray-600 opacity-0 peer-focus:opacity-100 transition-opacity duration-200">
                    Project Details *
                  </label>
                </div>

                {/* File Upload */}
                <div className="relative">
                  <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors duration-300 shadow-sm hover:shadow-md ${
                    selectedFiles.length > 0 
                      ? 'border-green-300 bg-green-50' 
                      : 'border-gray-300 hover:border-red-600'
                  }`}>
                    <input
                      type="file"
                      name="attachments"
                      multiple
                      accept=".pdf,.dwg,.jpg,.jpeg,.png,.doc,.docx"
                      className="hidden"
                      id="file-upload"
                      onChange={handleFileSelect}
                      ref={fileInputRef}
                    />
                    <label htmlFor="file-upload" className="cursor-pointer">
                      <div className="text-gray-600">
                        <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                        <p className="text-sm font-medium">
                          {selectedFiles.length > 0 
                            ? `${selectedFiles.length} file(s) selected` 
                            : 'Upload Project Files (Optional)'
                          }
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {selectedFiles.length > 0 
                            ? 'Click to add more files' 
                            : 'PDF, DWG, JPG, PNG, DOC (Max 10MB each)'
                          }
                        </p>
                      </div>
                    </label>
                  </div>
                  
                  {selectedFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                        <span>Selected Files ({selectedFiles.length})</span>
                        <button
                          type="button"
                          onClick={() => setSelectedFiles([])}
                          className="text-red-600 hover:text-red-700 font-medium"
                        >
                          Clear All
                        </button>
                      </div>
                      <div className="max-h-32 overflow-y-auto space-y-2">
                        {selectedFiles.map((file, index) => (
                          <div key={index} className="flex items-center justify-between bg-white px-3 py-2 rounded-md border border-gray-200 shadow-sm">
                            <div className="flex items-center min-w-0 flex-1">
                              <Upload className="h-4 w-4 mr-2 text-gray-500 flex-shrink-0" />
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium text-gray-700 truncate">{file.name}</p>
                                <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(index)}
                              className="ml-2 p-1 text-red-600 hover:text-red-700 hover:bg-red-50 rounded transition-colors duration-200"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    name="terms"
                    id="terms"
                    required
                    className="mt-1 h-4 w-4 text-red-600 focus:ring-red-600 border-gray-300 rounded transition-colors duration-200"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
                    I agree to the{" "}
                    <a href="#" className="text-red-600 hover:text-red-700 underline">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-red-600 hover:text-red-700 underline">
                      Privacy Policy
                    </a>
                    . I consent to being contacted about my inquiry.
                  </label>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-700 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 focus:ring-red-600/50"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                        />
                      </svg>
                      Send Message
                    </>
                  )}
                </Button>

                {submitMessage && (
                  <p className={`text-center text-sm ${submitMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                    {submitMessage.message}
                  </p>
                )}

                <p className="text-xs text-gray-500 text-center">
                  We'll respond to your inquiry within 24 hours during business days.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-4">
            {/* Company Header Card */}
            <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Square Detailing Pvt Ltd</h3>
                    <p className="text-blue-600 font-medium text-sm">Your Trusted Steel Detailing Partner</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Address Card */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-red-600">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-red-100 group-hover:bg-red-600 transition-colors duration-300 flex-shrink-0">
                    <MapPin className="h-4 w-4 text-red-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h3 className="font-bold text-gray-900 mb-2 text-sm group-hover:text-red-600 transition-colors duration-300">
                      Our Office Address
                    </h3>
                    <div className="space-y-0.5 text-gray-600 text-xs leading-relaxed">
                      <p className="font-semibold text-gray-800">Mangeshi Crystal "A" wing, Unit no 401/402</p>
                      <p>Opp Prem Auto, Birla College Road, Kalyan (W) 421301</p>
                      <p>Thane, Maharashtra, India</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Persons Cards - Equal Height Grid */}
            <div className="grid grid-cols-2 gap-3">
              {/* Hemant Chauhan */}
              <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-green-500 hover:scale-105">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-lime-500 to-lime-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg">
                      <span className="text-white font-bold text-sm">HC</span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">Hemant Chauhan</h3>
                    <p className="text-green-600 font-medium mb-2 text-xs">Senior Contact</p>

                    <div className="space-y-1">
                      <div className="flex items-center justify-center space-x-1 text-gray-600 hover:text-green-600 transition-colors duration-300">
                        <Phone className="h-3 w-3" />
                        <a href="tel:+919422569629" className="font-medium text-xs">
                          +91-9422569629
                        </a>
                      </div>
                      <div className="flex items-center justify-center space-x-1 text-gray-600 hover:text-green-600 transition-colors duration-300">
                        <Mail className="h-3 w-3" />
                        <a href="mailto:hemant@squaredetailing.com" className="font-medium text-xs">
                          hemant@squaredetailing.com
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Satish Patil */}
              <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500 hover:scale-105">
                <CardContent className="p-4">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-lime-600 to-lime-700 rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg">
                      <span className="text-white font-bold text-sm">SP</span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1 text-sm">Satish Patil</h3>
                    <p className="text-blue-600 font-medium mb-2 text-xs">Senior Contact</p>

                    <div className="space-y-1">
                      <div className="flex items-center justify-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors duration-300">
                        <Phone className="h-3 w-3" />
                        <a href="tel:+919820647042" className="font-medium text-xs">
                          +91-9820647042
                        </a>
                      </div>
                      <div className="flex items-center justify-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors duration-300">
                        <Mail className="h-3 w-3" />
                        <a href="mailto:satish@squaredetailing.com" className="font-medium text-xs">
                          satish@squaredetailing.com
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Business Hours Card - Compact */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-l-4 border-l-purple-500">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-purple-100 rounded-full group-hover:bg-purple-500 transition-colors duration-300 flex-shrink-0">
                    <Clock className="h-4 w-4 text-purple-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-bold text-gray-900 mb-2 text-sm group-hover:text-purple-600 transition-colors duration-300">
                      Business Hours
                    </h3>
                    <div className="grid grid-cols-3 gap-2 text-gray-600 text-xs">
                      <div className="text-center p-2 bg-gray-50 rounded hover:bg-purple-50 transition-colors duration-300">
                        <p className="font-semibold text-gray-800">Mon-Fri</p>
                        <p>9AM-6PM</p>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded hover:bg-purple-50 transition-colors duration-300">
                        <p className="font-semibold text-gray-800">Saturday</p>
                        <p>9AM-2PM</p>
                      </div>
                      <div className="text-center p-2 bg-gray-50 rounded hover:bg-purple-50 transition-colors duration-300">
                        <p className="font-semibold text-gray-800">Sunday</p>
                        <p className="text-red-600">Closed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Contact CTA - Compact */}
            <Card className="bg-gradient-to-r from-red-500 to-red-700 text-white shadow-xl">
              <CardContent className="p-4 text-center">
                <h3 className="text-lg font-bold mb-2">Ready to Start Your Project?</h3>
                <p className="text-orange-100 mb-4 text-sm">Get in touch with our experts for a free consultation</p>
                <div className="flex gap-2 justify-center">
                  <button className="bg-white text-orange-500 px-4 py-2 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center gap-1 text-sm">
                    <Phone className="w-4 h-4" />
                    Call Now
                  </button>
                  <button className="border-2 border-white text-white px-4 py-2 rounded-full font-semibold hover:bg-white hover:text-orange-500 transition-all duration-300 transform hover:scale-105 flex items-center gap-1 text-sm">
                    <Mail className="w-4 h-4" />
                    Email
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
