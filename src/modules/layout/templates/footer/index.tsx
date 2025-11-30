"use client"

import React from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content - 4 Column Grid */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Column 1: Brand Info */}
            <div className="space-y-4">
              {/* Brand Logo/Name */}
              <div>
                <h3 className="text-xl font-semibold bg-gradient-to-r from-primary via-primary-300 to-accent bg-clip-text text-transparent">
                  AuraVapour
                </h3>
              </div>
              
              {/* Mission Statement */}
              <p className="text-gray-400 text-sm leading-relaxed">
                Your trusted source for premium vaping products and expert advice. 
                Discover the perfect blend of quality and innovation.
              </p>
              
              {/* Social Media Icons */}
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors"
                  aria-label="Follow us on Facebook"
                >
                  {/* Facebook Icon */}
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors"
                  aria-label="Follow us on Instagram"
                >
                  {/* Instagram Icon */}
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987c6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.329-1.297L6.826 14.04c.523.642 1.329 1.052 2.229 1.052c1.554 0 2.804-1.297 2.804-2.851S10.609 9.39 9.055 9.39c-.9 0-1.706.41-2.229 1.052L5.12 8.791c.881-.807 2.032-1.297 3.329-1.297c2.532 0 4.583 2.051 4.583 4.583s-2.051 4.583-4.583 4.583v.328zm7.718-2.09c0 .328-.261.589-.589.589h-1.297v1.297c0 .328-.261.589-.589.589s-.589-.261-.589-.589v-1.297h-1.297c-.328 0-.589-.261-.589-.589s.261-.589.589-.589h1.297v-1.297c0-.328.261-.589.589-.589s.589.261.589.589v1.297h1.297c.328 0 .589.261.589.589z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors"
                  aria-label="Follow us on Twitter"
                >
                  {/* Twitter/X Icon */}
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-primary transition-colors"
                  aria-label="Follow us on YouTube"
                >
                  {/* YouTube Icon */}
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: Shop Links */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
                Shop
              </h3>
              <ul className="space-y-2">
                <li>
                  <LocalizedClientLink 
                    href="/collections/e-liquids" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    E-Liquids
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink 
                    href="/collections/vape-kits" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Vape Kits
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink 
                    href="/collections/disposables" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Disposables
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink 
                    href="/collections/pods-coils" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Pods & Coils
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink 
                    href="/collections/deals" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Deals
                  </LocalizedClientLink>
                </li>
              </ul>
            </div>

            {/* Column 3: Information Links */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
                Information
              </h3>
              <ul className="space-y-2">
                <li>
                  <LocalizedClientLink 
                    href="/about-us" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    About Us
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink 
                    href="/contact-us" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Contact Us
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink 
                    href="/delivery-information" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Delivery Information
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink 
                    href="/blog" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Our Blog
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink 
                    href="/size-guide" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Size Guide
                  </LocalizedClientLink>
                </li>
              </ul>
            </div>

            {/* Column 4: Support & Legal */}
            <div className="space-y-4">
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
                Support
              </h3>
              <ul className="space-y-2">
                <li>
                  <LocalizedClientLink 
                    href="/returns-policy" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Returns Policy
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink 
                    href="/terms-conditions" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Terms & Conditions
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink 
                    href="/privacy-policy" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Privacy Policy
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink 
                    href="/age-verification" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Age Verification Policy
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink 
                    href="/help-center" 
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    Help Center
                  </LocalizedClientLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Copyright and Payment Methods */}
        <div className="border-t border-slate-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            
            {/* Left Side: Copyright and Age Disclaimer */}
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4 text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © 2025 AuraVapour. All Rights Reserved.
              </p>
              <div className="hidden md:block w-px h-4 bg-slate-700"></div>
              <p className="text-yellow-400 text-sm font-medium">
                You must be 18 or over to purchase from this site.
              </p>
            </div>

            {/* Right Side: Payment Methods */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-400 text-sm mr-2">We Accept:</span>
              <div className="flex items-center space-x-2">
                {/* Payment Icons - Using simple text representations */}
                {/* In production, these would be actual payment provider logos */}
                <div className="bg-white rounded px-2 py-1 text-xs font-semibold text-gray-800">
                  VISA
                </div>
                <div className="bg-white rounded px-2 py-1 text-xs font-semibold text-gray-800">
                  MC
                </div>
                <div className="bg-accent rounded px-2 py-1 text-xs font-semibold text-white">
                  PayPal
                </div>
                <div className="bg-green-600 rounded px-2 py-1 text-xs font-semibold text-white">
                  Apple Pay
                </div>
                <div className="bg-orange-500 rounded px-2 py-1 text-xs font-semibold text-white">
                  Klarna
                </div>
              </div>
            </div>
          </div>

          {/* Additional Age Verification Notice for Mobile */}
          <div className="md:hidden mt-4 text-center">
            <p className="text-yellow-400 text-sm font-medium">
              You must be 18 or over to purchase from this site.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
