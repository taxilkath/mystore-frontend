"use client"

import React from "react"
import {
  TruckIcon,
  ChatBubbleLeftEllipsisIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline"

// Define the trust signals data structure
interface TrustSignal {
  id: string
  icon: React.ComponentType<{ className?: string }>
  heading: string
  description: string
}

// Static data for trust signals - can be easily modified or moved to CMS
const trustSignalsData: TrustSignal[] = [
  {
    id: "delivery",
    icon: TruckIcon,
    heading: "Fast, Free Delivery",
    description: "Get free next-day UK delivery on all orders over £20.",
  },
  {
    id: "support",
    icon: ChatBubbleLeftEllipsisIcon,
    heading: "Expert Customer Support",
    description: "Our knowledgeable team is here to help you find the perfect product.",
  },
  {
    id: "quality",
    icon: ShieldCheckIcon,
    heading: "Premium Curated Selection",
    description: "We only stock the most reliable and highest quality vape gear and liquids.",
  },
]

export default function TrustSignals() {
  return (
    <section className="py-16 bg-slate-800 border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why Shop With{" "}
            <span className="bg-gradient-to-r from-primary via-primary-300 to-accent bg-clip-text text-transparent">
              AuraVapour
            </span>
            ?
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            We're committed to providing you with the best vaping experience possible.
          </p>
        </div>

        {/* Trust Signals Grid */}
        {/* 
          Responsive grid structure:
          - grid-cols-1: Single column on mobile (default)
          - md:grid-cols-3: Three columns on medium screens and up (768px+)
          - gap-8: Consistent spacing between grid items
          - Items will stack vertically on mobile and display horizontally on desktop
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {trustSignalsData.map((signal) => {
            const IconComponent = signal.icon
            
            return (
              <div
                key={signal.id}
                className="text-center p-6 rounded-lg bg-slate-900/50 border border-slate-700/50 hover:border-primary/30 transition-all duration-300 hover:bg-slate-900/70"
              >
                {/* Icon */}
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-primary/10 border border-primary/20">
                    <IconComponent className="h-8 w-8 text-primary" />
                  </div>
                </div>

                {/* Heading */}
                <h3 className="text-xl font-bold text-white mb-3">
                  {signal.heading}
                </h3>

                {/* Description */}
                <p className="text-slate-300 leading-relaxed">
                  {signal.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Optional: Additional trust indicators */}
        <div className="mt-12 pt-8 border-t border-slate-700">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Secure SSL Checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>Over 10,000 Happy Customers</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span>5-Star Customer Reviews</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
