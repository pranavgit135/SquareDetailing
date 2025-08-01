"use client"

import type React from "react"

import { useState } from "react"
import { Facebook, Twitter, Linkedin, Instagram, MapPin, Phone, Mail, Clock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  return (
    <footer className="bg-[#010101] text-gray-400">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Block */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-white mb-2">Square Detailing</h3>
              <p className="text-sm text-gray-400 mb-4">Delivering Precision & Trust in Engineering Excellence</p>
            </div>

            {/* Social Media Icons */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#fa2d06] transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#fa2d06] transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#fa2d06] transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#fa2d06] transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-semibold text-white text-lg mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="hover:text-white transition-colors duration-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-white transition-colors duration-300">
                  Projects
                </a>
              </li>
              <li>
                <a href="#careers" className="hover:text-white transition-colors duration-300">
                  Careers
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-white transition-colors duration-300">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-semibold text-white text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="#engineering" className="hover:text-white transition-colors duration-300">
                  Engineering
                </a>
              </li>
              <li>
                <a href="#design" className="hover:text-white transition-colors duration-300">
                  Design & Drafting
                </a>
              </li>
              <li>
                <a href="#maintenance" className="hover:text-white transition-colors duration-300">
                  Maintenance
                </a>
              </li>
              <li>
                <a href="#procurement" className="hover:text-white transition-colors duration-300">
                  Procurement
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="font-semibold text-white text-lg mb-4">Contact Info</h4>

            {/* Contact Information */}
            <div className="space-y-3 mb-6">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#fa2d06] mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p>Mangeshi Crystal "A" wing,</p>
                  <p>Unit no 401/402, Opp Prem Auto,</p>
                  <p>Birla College Road, Kalyan (W) 421301</p>
                  <p>Thane, Maharashtra, India</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#fa2d06]" />
                <div className="text-sm">
                  <p>+91-9422569629</p>
                  
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#fa2d06]" />
                <div className="text-sm">
                  <p>hemant@squaredetailing.com</p>
                  <p>satish@squaredetailing.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-[#fa2d06]" />
                <p className="text-sm">Mon - Fri: 9:00 AM - 6:00 PM</p>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div>
              <h5 className="font-semibold text-white text-sm mb-3">Stay Updated</h5>
              {subscribed ? (
                <div className="bg-green-600 text-white p-3 rounded-lg text-sm text-center">
                  ✓ Successfully subscribed to our newsletter!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex space-x-2">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-gray-800 text-white border-gray-700 placeholder-gray-500 focus:border-[#fa2d06] focus:ring-[#fa2d06]"
                    required
                  />
                  <Button
                    type="submit"
                    className="bg-[#fa2d06] hover:bg-[#d6e830] hover:text-[#010101] text-white font-semibold px-4 transition-all duration-300"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Support Links */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap justify-center md:justify-start space-x-6">
              <a href="#contact" className="text-sm hover:text-white transition-colors duration-300">
                Contact Us
              </a>
              <a href="#faq" className="text-sm hover:text-white transition-colors duration-300">
                FAQs
              </a>
              <a href="#privacy" className="text-sm hover:text-white transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#terms" className="text-sm hover:text-white transition-colors duration-300">
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <p className="text-sm text-gray-500">© 2025 Square Detailing Pvt Ltd. All Rights Reserved.</p>
            <p className="text-sm text-gray-500">
              Powered by <span className="text-[#d6e830] font-semibold">Geo SofTech</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
