"use client"

import React, { useState, useEffect } from "react"

const GlassmorphismIntro = () => {
  const [isVisible, setIsVisible] = useState(true)
  const [hasAnimated, setHasAnimated] = useState(false)
  const [blurStage, setBlurStage] = useState(0) // 0: full blur, 1: medium blur, 2: light blur, 3: no blur

  useEffect(() => {
    console.log("GlassmorphismIntro: Component mounted")
    
    // Stage 1: Start initial fade after short delay
    const timer1 = setTimeout(() => {
      console.log("GlassmorphismIntro: Starting animation")
      setHasAnimated(true)
    }, 800)

    // Stage 2: Reduce blur to medium (from backdrop-blur-lg to backdrop-blur-md)
    const timer2 = setTimeout(() => {
      console.log("GlassmorphismIntro: Reducing blur to medium")
      setBlurStage(1)
    }, 1000)

    // Stage 3: Reduce blur to light (backdrop-blur-sm)
    const timer3 = setTimeout(() => {
      console.log("GlassmorphismIntro: Reducing blur to light")
      setBlurStage(2)
    }, 1000)

    // Stage 4: Remove blur completely (backdrop-blur-none)
    const timer4 = setTimeout(() => {
      console.log("GlassmorphismIntro: Removing blur completely")
      setBlurStage(3)
    }, 1600)

    // Final: Hide the overlay completely
    const hideTimer = setTimeout(() => {
      console.log("GlassmorphismIntro: Hiding overlay")
      setIsVisible(false)
    }, 3000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
      clearTimeout(timer4)
      clearTimeout(hideTimer)
    }
  }, [])

  console.log("GlassmorphismIntro: Render - isVisible:", isVisible, "hasAnimated:", hasAnimated, "blurStage:", blurStage)

  if (!isVisible) return null

  // Dynamic blur class based on stage
  const getBlurClass = () => {
    switch (blurStage) {
      case 0: return 'backdrop-blur-2xl'  // Maximum blur
      case 1: return 'backdrop-blur-lg'   // Medium blur
      case 2: return 'backdrop-blur-md'   // Light blur
      case 3: return 'backdrop-blur-sm'   // Minimal blur
      default: return 'backdrop-blur-none' // No blur
    }
  }

  // Dynamic opacity based on stage and animation
  const getOpacity = () => {
    if (blurStage >= 3) return 'opacity-20'
    if (blurStage >= 2) return 'opacity-40'
    if (blurStage >= 1) return 'opacity-60'
    return hasAnimated ? 'opacity-80' : 'opacity-100'
  }

  return (
    <div className="fixed inset-0 z-[9999] pointer-events-none">
      {/* Enhanced Glassmorphism Overlay with Progressive Blur Reduction */}
      <div 
        className={`
          absolute inset-0 
          ${getBlurClass()}
          transition-all duration-1000 ease-out
          ${getOpacity()}
        `}
        style={{
          background: `
            radial-gradient(circle at 30% 20%, rgba(212, 175, 55, 0.25) 0%, transparent 60%),
            radial-gradient(circle at 70% 80%, rgba(255, 107, 107, 0.2) 0%, transparent 60%),
            radial-gradient(circle at 50% 50%, rgba(28, 28, 28, 0.9) 0%, rgba(28, 28, 28, 0.7) 100%)
          `,
        }}
      >
        {/* Center Logo with Enhanced Animation */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className={`
            text-center transform transition-all duration-2000 ease-out
            ${blurStage >= 2 ? 'opacity-0 scale-95 translate-y-4' : 'opacity-100 scale-100 translate-y-0'}
          `}>
            <div className={`
              text-primary font-headline font-bold text-3xl md:text-4xl lg:text-5xl mb-4 tracking-wider
              transition-all duration-1500 ease-out
              ${blurStage >= 1 ? 'opacity-80' : 'opacity-100'}
            `}>
              AURAVAPOUR
            </div>
            <div className={`
              text-secondary font-body text-base md:text-lg tracking-widest
              transition-all duration-1800 ease-out
              ${blurStage >= 1 ? 'opacity-60' : 'opacity-100'}
            `}>
              P R E M I U M  ·  C O L L E C T I O N
            </div>
          </div>
        </div>

        {/* Enhanced Border Effect with Progressive Fade */}
        <div 
          className={`
            absolute inset-6 md:inset-8 rounded-2xl border-2 border-primary/50
            transition-all duration-1200 ease-out
            ${blurStage >= 3 ? 'opacity-0 scale-105' : blurStage >= 2 ? 'opacity-30 scale-102' : blurStage >= 1 ? 'opacity-60 scale-101' : 'opacity-100 scale-100'}
          `}
          style={{
            boxShadow: `
              0 0 30px rgba(212, 175, 55, ${blurStage >= 2 ? '0.2' : '0.4'}),
              inset 0 0 20px rgba(212, 175, 55, ${blurStage >= 1 ? '0.05' : '0.1'})
            `
          }}
        />

        {/* Subtle Shimmer Effect */}
        <div 
          className={`
            absolute inset-0 overflow-hidden
            transition-opacity duration-1000 ease-out
            ${blurStage >= 2 ? 'opacity-100' : 'opacity-0'}
          `}
        >
          <div 
            className="absolute inset-0 w-full h-full opacity-20"
            style={{
              background: `linear-gradient(45deg, 
                transparent 40%, 
                rgba(255, 107, 107, 0.3) 48%, 
                rgba(255, 107, 107, 0.5) 50%, 
                rgba(255, 107, 107, 0.3) 52%, 
                transparent 60%
              )`,
              transform: `translateX(${blurStage >= 2 ? '100%' : '-100%'})`,
              transition: 'transform 1.5s ease-out'
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default GlassmorphismIntro
