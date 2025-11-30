"use client"

import React, { useState, useEffect } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const SmokeEffectLogo = () => {
  const [hasLoaded, setHasLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [showLoadSmoke, setShowLoadSmoke] = useState(false)

  useEffect(() => {
    // Check if logo smoke has been shown in this session
    const hasShownSmoke = sessionStorage.getItem('logo-smoke-shown')
    
    if (!hasShownSmoke) {
      // Delay smoke effect to start after glassmorphism intro
      const timer = setTimeout(() => {
        setShowLoadSmoke(true)
        setHasLoaded(true)
        sessionStorage.setItem('logo-smoke-shown', 'true')
      }, 6000) // Start after glassmorphism intro completes

      return () => clearTimeout(timer)
    } else {
      setHasLoaded(true)
    }
  }, [])

  return (
    <div className="relative">
      {/* Main Logo */}
      <LocalizedClientLink 
        href="/" 
        className="block select-none relative z-10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <span className="text-2xl font-headline font-bold bg-gradient-to-r from-primary via-primary-300 to-accent bg-clip-text text-transparent tracking-wide">
          AuraVapour
        </span>
      </LocalizedClientLink>

      {/* Load Smoke Effects */}
      {showLoadSmoke && (
        <div className="absolute inset-0 pointer-events-none overflow-visible">x`x`
          {/* Main smoke wisp */}
          <div
            className="absolute -top-2 -left-2 w-16 h-16 opacity-60 animate-smoke-rise"
            style={{
              background: `radial-gradient(ellipse at center, 
                rgba(255, 255, 255, 0.4) 0%,
                rgba(212, 175, 55, 0.2) 30%,
                rgba(255, 255, 255, 0.1) 60%,
                transparent 100%
              )`,
              filter: 'blur(1px)',
            }}
          />

          {/* Secondary wisp 1 */}
          <div
            className="absolute -top-1 left-8 w-12 h-12 opacity-40 animate-smoke-wisp-1"
            style={{
              background: `radial-gradient(ellipse at center, 
                rgba(255, 255, 255, 0.3) 0%,
                rgba(212, 175, 55, 0.15) 40%,
                transparent 80%
              )`,
              filter: 'blur(0.5px)',
            }}
          />

          {/* Secondary wisp 2 */}
          <div
            className="absolute top-0 -right-2 w-10 h-10 opacity-30 animate-smoke-wisp-2"
            style={{
              background: `radial-gradient(ellipse at center, 
                rgba(255, 255, 255, 0.25) 0%,
                rgba(212, 175, 55, 0.1) 50%,
                transparent 90%
              )`,
              filter: 'blur(1px)',
            }}
          />

          {/* Gold shimmer particles */}
          <div className="absolute -top-1 left-4 w-1 h-1 bg-primary opacity-60 rounded-full animate-smoke-rise" 
               style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1 right-2 w-0.5 h-0.5 bg-primary opacity-40 rounded-full animate-smoke-wisp-1" 
               style={{ animationDelay: '1s' }} />
        </div>
      )}

      {/* Hover Smoke Effects */}
      {isHovered && hasLoaded && (
        <div className="absolute inset-0 pointer-events-none overflow-visible">
          {/* Hover smoke swirl 1 */}
          <div
            className="absolute -top-1 left-2 w-14 h-14 opacity-50 animate-smoke-swirl"
            style={{
              background: `radial-gradient(ellipse at center, 
                rgba(255, 255, 255, 0.3) 0%,
                rgba(212, 175, 55, 0.15) 35%,
                rgba(255, 255, 255, 0.05) 70%,
                transparent 100%
              )`,
              filter: 'blur(0.8px)',
            }}
          />

          {/* Hover smoke swirl 2 */}
          <div
            className="absolute top-0 right-0 w-10 h-10 opacity-40 animate-smoke-swirl"
            style={{
              background: `radial-gradient(ellipse at center, 
                rgba(255, 255, 255, 0.25) 0%,
                rgba(212, 175, 55, 0.1) 40%,
                transparent 85%
              )`,
              filter: 'blur(1px)',
              animationDelay: '0.2s',
            }}
          />

          {/* Subtle gold particles on hover */}
          <div className="absolute top-0 left-6 w-0.5 h-0.5 bg-primary opacity-70 rounded-full animate-smoke-swirl" 
               style={{ animationDelay: '0.1s' }} />
          <div className="absolute -top-0.5 right-4 w-1 h-1 bg-accent opacity-50 rounded-full animate-smoke-swirl" 
               style={{ animationDelay: '0.3s' }} />
        </div>
      )}

      {/* Ambient glow effect on hover */}
      {isHovered && (
        <div 
          className="absolute inset-0 -m-2 rounded-lg opacity-20 transition-opacity duration-300"
          style={{
            background: `radial-gradient(ellipse at center, 
              rgba(212, 175, 55, 0.1) 0%,
              rgba(255, 107, 107, 0.05) 50%,
              transparent 100%
            )`,
            filter: 'blur(8px)',
          }}
        />
      )}
    </div>
  )
}

export default SmokeEffectLogo
