"use client"

import React, { useState, useEffect } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import SmokeEffectLogo from "@modules/common/components/smoke-logo"
import {
  Bars3Icon,
  XMarkIcon,
  ShoppingCartIcon,
  UserIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline"
import { StarIcon } from "@heroicons/react/24/solid"

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  // Handle dropdown click
  const handleDropdownClick = (dropdown: string) => {
    if (openDropdown === dropdown) {
      setOpenDropdown(null) // Close if already open
    } else {
      setOpenDropdown(dropdown) // Open this dropdown
    }
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      // Don't close if clicking on dropdown button or dropdown content
      if (!target.closest('[data-dropdown]')) {
        setOpenDropdown(null)
      }
    }

    if (openDropdown) {
      document.addEventListener('click', handleDocumentClick)
    }

    return () => {
      document.removeEventListener('click', handleDocumentClick)
    }
  }, [openDropdown])

  const mainLinks = [
    { label: "Disposables", href: "/collections/disposables" },
    { label: "Pods & Coils", href: "/collections/pods-coils" },
    { label: "Deals", href: "/collections/deals" },
  ]

  return (
    <div className="sticky top-0 inset-x-0 z-50">
      {/* Top USP Bar */}
      <div className="w-full bg-background border-b border-primary/20">
        <div className="content-container mx-auto flex items-center justify-center h-12 px-4 lg:px-0 text-xs">
          {/* Centered slogans */}
          <div className="flex items-center space-x-6">
            <p className="text-accent font-semibold">🚚 Free UK Delivery Over £20</p>
            <p className="text-primary font-medium">⚡ Same Day Dispatch</p>
            <p className="text-secondary">🔒 Secure Payment</p>
            <span className="text-secondary">•</span>
            <a
              href="https://uk.trustpilot.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-secondary hover:text-primary transition-colors"
            >
              <StarIcon className="h-4 w-4 text-primary" />
              Trustpilot
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="w-full bg-background-light/95 backdrop-blur supports-[backdrop-filter]:bg-background-light/90 border-b border-primary/20">
        <nav className="content-container mx-auto flex items-center justify-between h-16 px-4 lg:px-0 text-white">
          {/* Left: Logo with Smoke Effect */}
          <div className="flex items-center gap-3">
            <SmokeEffectLogo />
          </div>

          {/* Center: Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6">
            {/* E-Liquids with dropdown */}
            <div className="relative" data-dropdown>
              <button
                onClick={() => handleDropdownClick('eliquids')}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg transition-all duration-200 font-body ${
                  openDropdown === 'eliquids' 
                    ? 'text-primary bg-background-card/50' 
                    : 'hover:text-primary hover:bg-background-card/30'
                }`}
                aria-haspopup="true"
                aria-expanded={openDropdown === 'eliquids'}
              >
                E-Liquids 
                <ChevronDownIcon className={`h-4 w-4 transition-transform duration-200 ${
                  openDropdown === 'eliquids' ? 'rotate-180' : ''
                }`} />
              </button>
              
              {/* Clean dropdown without header */}
              <div 
                className={`absolute left-0 top-full mt-2 w-56 transition-all duration-200 ${
                  openDropdown === 'eliquids' 
                    ? 'opacity-100 translate-y-0 pointer-events-auto' 
                    : 'opacity-0 -translate-y-2 pointer-events-none'
                }`}
                data-dropdown
              >
                <div className="bg-background-card rounded-lg shadow-2xl border border-primary/30 overflow-hidden">
                  <div className="py-2">
                    <LocalizedClientLink 
                      href="/collections/nic-salts" 
                      className="flex items-center px-4 py-3 text-white hover:bg-primary/10 hover:text-primary transition-colors group"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                      <div>
                        <div className="font-medium font-body">Nic Salts</div>
                        <div className="text-xs text-secondary">Smooth, satisfying nicotine</div>
                      </div>
                    </LocalizedClientLink>
                    <LocalizedClientLink 
                      href="/collections/shortfills" 
                      className="flex items-center px-4 py-3 text-white hover:bg-primary/10 hover:text-primary transition-colors group"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <div className="w-2 h-2 bg-accent rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                      <div>
                        <div className="font-medium font-body">Shortfills</div>
                        <div className="text-xs text-secondary">High VG, big clouds</div>
                      </div>
                    </LocalizedClientLink>
                    <LocalizedClientLink 
                      href="/collections/brands" 
                      className="flex items-center px-4 py-3 text-white hover:bg-primary/10 hover:text-primary transition-colors group"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                      <div>
                        <div className="font-medium font-body">By Brand</div>
                        <div className="text-xs text-secondary">Shop by manufacturer</div>
                      </div>
                    </LocalizedClientLink>
                  </div>
                </div>
              </div>
            </div>

            {/* Vape Kits with dropdown */}
            <div className="relative" data-dropdown>
              <button
                onClick={() => handleDropdownClick('kits')}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg transition-all duration-200 font-body ${
                  openDropdown === 'kits' 
                    ? 'text-primary bg-background-card/50' 
                    : 'hover:text-primary hover:bg-background-card/30'
                }`}
                aria-haspopup="true"
                aria-expanded={openDropdown === 'kits'}
              >
                Vape Kits 
                <ChevronDownIcon className={`h-4 w-4 transition-transform duration-200 ${
                  openDropdown === 'kits' ? 'rotate-180' : ''
                }`} />
              </button>
              
              {/* Clean dropdown without header */}
              <div 
                className={`absolute left-0 top-full mt-2 w-56 transition-all duration-200 ${
                  openDropdown === 'kits' 
                    ? 'opacity-100 translate-y-0 pointer-events-auto' 
                    : 'opacity-0 -translate-y-2 pointer-events-none'
                }`}
                data-dropdown
              >
                <div className="bg-background-card rounded-lg shadow-2xl border border-primary/30 overflow-hidden">
                  <div className="py-2">
                    <LocalizedClientLink 
                      href="/collections/starter-kits" 
                      className="flex items-center px-4 py-3 text-white hover:bg-primary/10 hover:text-primary transition-colors group"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <div className="w-2 h-2 bg-accent rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                      <div>
                        <div className="font-medium font-body">Starter Kits</div>
                        <div className="text-xs text-secondary">Perfect for beginners</div>
                      </div>
                    </LocalizedClientLink>
                    <LocalizedClientLink 
                      href="/collections/pod-kits" 
                      className="flex items-center px-4 py-3 text-white hover:bg-primary/10 hover:text-primary transition-colors group"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                      <div>
                        <div className="font-medium font-body">Pod Kits</div>
                        <div className="text-xs text-secondary">Compact and convenient</div>
                      </div>
                    </LocalizedClientLink>
              <LocalizedClientLink
                      href="/collections/advanced-kits" 
                      className="flex items-center px-4 py-3 text-white hover:bg-primary/10 hover:text-primary transition-colors group"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3 group-hover:scale-125 transition-transform"></div>
                      <div>
                        <div className="font-medium font-body">Advanced Kits</div>
                        <div className="text-xs text-secondary">For experienced vapers</div>
                      </div>
              </LocalizedClientLink>
            </div>
                </div>
              </div>
            </div>

            {mainLinks.map((l) => (
                <LocalizedClientLink
                key={l.label} 
                href={l.href} 
                className="px-3 py-2 rounded-lg font-body hover:text-primary hover:bg-background-card/30 transition-all duration-200"
              >
                {l.label}
              </LocalizedClientLink>
            ))}
          </div>

          {/* Right: Action Icons */}
          <div className="flex items-center gap-4">
            <button aria-label="Search" className="p-2 rounded-md hover:bg-background-card/60 hover:text-primary transition-all duration-200">
              <MagnifyingGlassIcon className="h-5 w-5" />
            </button>
            
            {/* Account Link */}
            <LocalizedClientLink 
              href="/account" 
              aria-label="Account" 
              className="p-2 rounded-md hover:bg-background-card/60 hover:text-primary transition-all duration-200"
            >
              <UserIcon className="h-5 w-5" />
            </LocalizedClientLink>
            
            <LocalizedClientLink href="/cart" aria-label="Cart" className="relative p-2 rounded-md hover:bg-background-card/60 hover:text-primary transition-all duration-200">
              <ShoppingCartIcon className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center h-4 min-w-[1rem] px-1 rounded-full bg-accent text-[10px] font-semibold text-white">
                2
              </span>
                </LocalizedClientLink>

            {/* Hamburger for mobile */}
            <button
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-md hover:bg-background-card/60 hover:text-primary transition-all duration-200"
              onClick={() => setMobileOpen(true)}
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`lg:hidden fixed inset-0 z-50 ${mobileOpen ? "" : "pointer-events-none"}`}>
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMobileOpen(false)}
        />
        {/* Panel */}
        <div
          className={`absolute right-0 top-0 h-full w-80 max-w-[85%] bg-slate-900 border-l border-slate-800 shadow-2xl transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between h-14 px-4 border-b border-slate-800">
            <span className="text-base font-semibold">Menu</span>
            <button aria-label="Close menu" className="p-2 rounded-md hover:bg-slate-800/60" onClick={() => setMobileOpen(false)}>
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          <div className="px-4 py-3">
            {/* Group: E-Liquids */}
            <div className="mb-2">
              <p className="uppercase text-xs text-slate-400 mb-1">E-Liquids</p>
              <div className="flex flex-col divide-y divide-slate-800 rounded-md overflow-hidden border border-slate-800">
                <LocalizedClientLink href="/collections/nic-salts" className="px-3 py-2 hover:bg-slate-800">
                  Nic Salts
                </LocalizedClientLink>
                <LocalizedClientLink href="/collections/shortfills" className="px-3 py-2 hover:bg-slate-800">
                  Shortfills
                </LocalizedClientLink>
                <LocalizedClientLink href="/collections/brands" className="px-3 py-2 hover:bg-slate-800">
                  By Brand
                </LocalizedClientLink>
              </div>
            </div>

            {/* Group: Vape Kits */}
            <div className="mb-4">
              <p className="uppercase text-xs text-slate-400 mb-1">Vape Kits</p>
              <div className="flex flex-col divide-y divide-slate-800 rounded-md overflow-hidden border border-slate-800">
                <LocalizedClientLink href="/collections/starter-kits" className="px-3 py-2 hover:bg-slate-800">
                  Starter Kits
                </LocalizedClientLink>
                <LocalizedClientLink href="/collections/pod-kits" className="px-3 py-2 hover:bg-slate-800">
                  Pod Kits
                </LocalizedClientLink>
                <LocalizedClientLink href="/collections/advanced-kits" className="px-3 py-2 hover:bg-slate-800">
                  Advanced Kits
                </LocalizedClientLink>
              </div>
            </div>

            {/* Flat links */}
            <div className="flex flex-col gap-2">
              {mainLinks.map((l) => (
                <LocalizedClientLink key={l.label} href={l.href} className="px-3 py-2 rounded-md border border-slate-800 hover:bg-slate-800">
                  {l.label}
                </LocalizedClientLink>
              ))}
            </div>

            {/* Mobile Auth Section */}
            <div className="mt-6 pt-6 border-t border-slate-800">
              <LocalizedClientLink
                href="/account"
                className="w-full px-3 py-2 rounded-md border border-slate-800 hover:bg-slate-800 flex items-center gap-2 text-left"
                onClick={() => setMobileOpen(false)}
              >
                <UserIcon className="h-5 w-5" />
                <span>Account</span>
              </LocalizedClientLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
