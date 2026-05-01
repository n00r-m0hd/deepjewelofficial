"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AppointmentModalProps {
  isOpen: boolean
  onClose: () => void      
  
}

export function AppointmentModal({ isOpen, onClose }: AppointmentModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    address: "",
    message: "",
  })

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email"
    if (!formData.phone.trim()) newErrors.phone = "Phone is required"
    if (!formData.date) newErrors.date = "Date is required"
    if (!formData.address.trim()) newErrors.address = "Address is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
  
    if (!validateForm()) return
  
    setIsLoading(true)
  
    try {
      const response = await fetch("http://localhost:8000/api/jewel/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          address: formData.address,
          // date: formData.date, // include ONLY if backend supports it
        }),
      })
  
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData?.detail || "Something went wrong")
      }
  
      const data = await response.json()
      console.log("Appointment submitted:", data)
  
      setIsSubmitted(true)
  
      setTimeout(() => {
        onClose()
        setIsSubmitted(false)
        setFormData({
          name: "",
          email: "",
          phone: "",
          date: "",
          address: "",
          message: "",
        })
        setIsLoading(false)
      }, 2500)
  
    } catch (error: any) {
      console.error("API Error:", error)
      setIsLoading(false)
      alert(error.message || "Failed to submit appointment")
    }
  }
  
  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault()
    
  //   if (!validateForm()) return

  //   setIsLoading(true)
    
  //   try {
  //     // Simulate API call
  //     await new Promise((resolve) => setTimeout(resolve, 1500))
      
  //     console.log("[v0] Appointment submitted:", formData)
  //     setIsSubmitted(true)
      
  //     setTimeout(() => {
  //       onClose()
  //       setIsSubmitted(false)
  //       setFormData({ name: "", email: "", phone: "", date: "", address: "", message: "" })
  //       setIsLoading(false)
  //     }, 2500)
  //   } catch (error) {
  //     console.error("[v0] Error submitting appointment:", error)
  //     setIsLoading(false)
  //   }
  // }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 sm:p-6">
      <div className="bg-gradient-to-b from-slate-900 to-black border border-accent/30 rounded-2xl w-full max-w-md sm:max-w-lg shadow-2xl animate-in fade-in zoom-in duration-300 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 relative p-6 sm:p-8 border-b border-accent/20 bg-gradient-to-b from-slate-900 to-slate-900/50">
          <h2 className="text-xl sm:text-2xl font-light text-white font-serif tracking-wide">Schedule Your Appointment</h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-2">Experience luxury jewelry consultation with our experts</p>
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-gray-400 hover:text-accent transition-colors duration-300"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form */}
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4 sm:space-y-5">
            {/* Full Name */}
            <div>
              <label className="block text-xs sm:text-sm font-light text-gray-300 mb-2 uppercase tracking-wide">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors ${
                  errors.name ? "border-red-500 focus:border-red-500" : "border-accent/30 focus:border-accent"
                }`}
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs sm:text-sm font-light text-gray-300 mb-2 uppercase tracking-wide">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors ${
                  errors.email ? "border-red-500 focus:border-red-500" : "border-accent/30 focus:border-accent"
                }`}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs sm:text-sm font-light text-gray-300 mb-2 uppercase tracking-wide">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 (555) 000-0000"
                className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors ${
                  errors.phone ? "border-red-500 focus:border-red-500" : "border-accent/30 focus:border-accent"
                }`}
              />
              {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
            </div>

            {/* Preferred Date */}
            <div>
              <label className="block text-xs sm:text-sm font-light text-gray-300 mb-2 uppercase tracking-wide">Preferred Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white focus:outline-none transition-colors ${
                  errors.date ? "border-red-500 focus:border-red-500" : "border-accent/30 focus:border-accent"
                }`}
              />
              {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
            </div>

            {/* Address */}
            <div>
              <label className="block text-xs sm:text-sm font-light text-gray-300 mb-2 uppercase tracking-wide">Store Address / Location</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter your preferred store location"
                className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors ${
                  errors.address ? "border-red-500 focus:border-red-500" : "border-accent/30 focus:border-accent"
                }`}
              />
              {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs sm:text-sm font-light text-gray-300 mb-2 uppercase tracking-wide">Additional Message (Optional)</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your jewelry preferences or any special requests..."
                rows={3}
                className="w-full px-4 py-3 bg-white/5 border border-accent/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-accent text-black hover:bg-amber-300 disabled:bg-accent/50 disabled:cursor-not-allowed font-light tracking-wider py-3 transition-all duration-300 rounded-lg font-serif"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="inline-block w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Submitting...
                  </span>
                ) : (
                  "Schedule Appointment"
                )}
              </Button>
            </div>
          </form>
        ) : (
          <div className="p-8 sm:p-12 text-center">
            <div className="w-16 h-16 bg-accent/20 border-2 border-accent rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl sm:text-2xl font-light text-white mb-2 font-serif">Thank You!</h3>
            <p className="text-gray-400 text-sm">
              Your appointment request has been received. Our team will contact you shortly at {formData.email} to confirm your appointment.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
