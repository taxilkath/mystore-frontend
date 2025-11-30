"use client"

import React, { useState } from "react"

export default function NewsletterSignup() {
  // State management for the email input field
  // This hook stores the current value of the email input and provides a setter function
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  // Handle form submission
  // This function is triggered when the user submits the form
  // Currently logs the email and prevents default form behavior
  // In a real app, this would connect to your email service (Mailchimp, SendGrid, etc.)
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault() // Prevent default form submission behavior
    
    // Basic email validation
    if (!email || !email.includes("@")) {
      alert("Please enter a valid email address")
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Log the captured email (in production, send to your email service)
      console.log("Newsletter signup email:", email)
      
      // Show success state
      setIsSubmitted(true)
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setEmail("")
        setIsSubmitted(false)
      }, 3000)
      
    } catch (error) {
      console.error("Newsletter signup error:", error)
      alert("Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  // Handle input change
  // Updates the email state whenever the user types in the input field
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
  }

  return (
    <section className="py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
          Get{" "}
          <span className="bg-gradient-to-r from-primary via-primary-300 to-accent bg-clip-text text-transparent">
            10% Off
          </span>{" "}
          Your Next Order
        </h2>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Join The AuraVapour Club for exclusive deals, new product announcements, 
          and expert tips delivered right to your inbox.
        </p>

        {/* Newsletter Form */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          {/* 
            Responsive form layout:
            - On mobile: Input and button stack vertically (flex-col)
            - On desktop: Input and button side-by-side (sm:flex-row)
          */}
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Email Input Field */}
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="Enter your email"
                required
                disabled={isSubmitting || isSubmitted}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Email address for newsletter signup"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || isSubmitted || !email}
              className="px-6 py-3 bg-gradient-to-r from-accent via-accent-400 to-accent-600 text-white font-semibold rounded-lg hover:from-accent-500 hover:to-accent-700 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-accent disabled:hover:to-accent-600 whitespace-nowrap"
            >
              {isSubmitting ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Subscribing...
                </span>
              ) : isSubmitted ? (
                <span className="flex items-center">
                  <svg className="mr-2 h-4 w-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Subscribed!
                </span>
              ) : (
                "Claim Discount"
              )}
            </button>
          </div>
        </form>

        {/* Success Message */}
        {isSubmitted && (
          <div className="mt-6 p-4 bg-green-900/30 border border-green-500/30 rounded-lg">
            <p className="text-green-400 font-medium">
              🎉 Welcome to the club! Check your email for your 10% discount code.
            </p>
          </div>
        )}

        {/* Additional Trust Elements */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <svg className="h-4 w-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>No spam, ever</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>Unsubscribe anytime</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="h-4 w-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>Weekly updates only</span>
          </div>
        </div>
      </div>
    </section>
  )
}

