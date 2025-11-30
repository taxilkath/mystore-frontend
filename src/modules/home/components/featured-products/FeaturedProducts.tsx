"use client"

import React, { useMemo, useRef, useEffect, useState } from "react"
import { HttpTypes } from "@medusajs/types"
import ProductCard from "./ProductCard"
import { getSafeImageSrc } from "@lib/util/image"

interface FeaturedProductsProps {
  products: HttpTypes.StoreProduct[]
}

const categories = [
  {
    title: "PREFILLED POD KITS",
    image: "https://www.vapeshop.co.uk/cdn/shop/files/Prefilled-Pod-KitsVS-Prefilled-Pod-Kits.png?height=800&v=1748945770",
    description: "For easy on-the-go sessions. Shop the best prefilled pod kits.",
    href: "/store?category=prefilled-pod-kits"
  },
  {
    title: "NICOTINE POUCHES",
    image: "https://www.vapeshop.co.uk/cdn/shop/files/vs-pre-filled-pods.jpg?height=800&v=1713438154",
    description: "Convenient and discreet. Find the best tobacco‑free pouches.",
    href: "/store?category=nicotine-pouches"
  },
  {
    title: "PRE-FILLED PODS",
    image: "https://www.vapeshop.co.uk/cdn/shop/files/vs-pre-filled-pods_3.png?height=800&v=1722347808",
    description: "A hassle-free experience. Shop our delicious pre‑filled pods.",
    href: "/store?category=pre-filled-pods"
  },
  {
    title: "TRENDING VAPE KITS",
    image: "https://www.vapeshop.co.uk/cdn/shop/files/vs-trending-kits.jpg?height=800&v=1713437294",
    description: "From starter kits to sub‑ohm kits. See what's popular now.",
    href: "/store?category=trending-vape-kits"
  },
  {
    title: "E-LIQUIDS",
    image: "https://phoenixeliquid.co.uk/wp-content/uploads/2018/10/eliquid-cat.png",
    description: "Premium e-liquids in a variety of flavors. From fruity to dessert, find your perfect vape.",
    href: "/store?category=e-liquids"
  },
  {
    title: "COILS",
    image: "https://www.vapeshop.co.uk/cdn/shop/files/vs-coils.jpg?height=800&v=1713437294",
    description: "High-quality replacement coils for all your favorite devices. Keep your vape performing at its best.",
    href: "/store?category=coils"
  },
  {
    title: "HEATED TOBACCO",
    image: "https://www.vapeshop.co.uk/cdn/shop/files/heated-tobacco.jpg?height=800&v=1713437294",
    description: "Experience the future of tobacco. Premium heated tobacco products for a modern alternative.",
    href: "/store?category=heated-tobacco"
  }
]

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  // Duplicate categories for seamless infinite scroll
  const duplicatedCategories = useMemo(() => [...categories, ...categories], [])
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const scrollContentRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const dragStateRef = useRef({ startX: 0, scrollLeft: 0 })

  // Handle mouse wheel horizontal scrolling
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const handleWheel = (e: WheelEvent) => {
      // Convert vertical scroll to horizontal
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault()
        container.scrollLeft += e.deltaY
      } else {
        // Allow native horizontal scrolling if user is scrolling horizontally
        container.scrollLeft += e.deltaX
      }
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [])

  // Handle drag scrolling
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!isDragging || !scrollContainerRef.current) return
      e.preventDefault()
      const x = e.pageX - scrollContainerRef.current.offsetLeft
      const walk = (x - dragStateRef.current.startX) * 2 // Scroll speed multiplier
      scrollContainerRef.current.scrollLeft = dragStateRef.current.scrollLeft - walk
    }

    const handleGlobalMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove)
      document.addEventListener('mouseup', handleGlobalMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleGlobalMouseMove)
        document.removeEventListener('mouseup', handleGlobalMouseUp)
      }
    }
  }, [isDragging])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return
    setIsDragging(true)
    dragStateRef.current.startX = e.pageX - scrollContainerRef.current.offsetLeft
    dragStateRef.current.scrollLeft = scrollContainerRef.current.scrollLeft
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  return (
    <section className="py-16 bg-slate-900 overflow-hidden">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our Best Sellers
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Discover the most popular products in our collection. 
            From premium e-liquids to cutting-edge devices.
          </p>
        </div>

        {/* Auto-scrolling Category Carousel */}
        <div 
          className="relative carousel-container"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false)
            setIsDragging(false)
          }}
        >
          <div 
            ref={scrollContainerRef}
            className={`overflow-x-auto overflow-y-hidden scrollbar-hide ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div 
              ref={scrollContentRef}
              className={`flex gap-4 md:gap-6 ${!isHovered ? 'animate-scroll' : ''}`}
            >
              {duplicatedCategories.map((category, index) => (
                <a
                  key={`${category.title}-${index}`}
                  href={category.href}
                  className="group bg-background-card border border-primary/20 rounded-lg overflow-hidden hover:border-primary/40 hover:shadow-xl transition-all duration-300 flex-shrink-0 w-[200px] sm:w-[220px] md:w-[240px] lg:w-[280px] xl:w-[300px]"
                  onClick={(e) => {
                    if (isDragging) {
                      e.preventDefault()
                    }
                  }}
                >
                  <div className="relative w-full aspect-[3/4] bg-background-light">
                    <img
                      src={getSafeImageSrc(category.image)}
                      alt={category.title}
                      className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    {/* Hover Overlay with Description */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-center p-4">
                        <p className="text-white text-sm leading-relaxed">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 text-center">
                    <h3 className="text-base font-bold text-white group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Optional: View All Products Link */}
        <div className="text-center mt-12">
          <a
            href="/store"
            className="inline-flex items-center justify-center px-6 py-3 text-white bg-gradient-to-r from-accent to-accent-600 rounded-lg hover:from-accent-500 hover:to-accent-700 transition-all duration-300 font-semibold"
          >
            View All Products
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

// Mock sample products for development and testing purposes
// This represents the structure of MedusaJS product objects
export const sampleProducts: HttpTypes.StoreProduct[] = [
  {
    id: "prod_01",
    title: "Vaporesso XROS 3 Mini Kit",
    handle: "vaporesso-xros-3-mini",
    thumbnail: "https://images.unsplash.com/photo-1566659907117-5e75b7fe6da1?ixlib=rb-4.0.3&w=400&q=80",
    variants: [
      {
        id: "variant_01",
        calculated_price: {
          calculated_amount: 2499, // £24.99 in pence
          currency_code: "GBP",
        },
        prices: [
          {
            id: "price_01",
            amount: 2499,
            currency_code: "GBP",
          },
        ],
      },
    ],
    images: [],
    status: "published" as const,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "prod_02",
    title: "Blue Razz Lemonade - 50ml Shortfill",
    handle: "blue-razz-lemonade-50ml",
    thumbnail: "https://images.unsplash.com/photo-1590301157890-4810ed352733?ixlib=rb-4.0.3&w=400&q=80",
    variants: [
      {
        id: "variant_02",
        calculated_price: {
          calculated_amount: 1299, // £12.99 in pence
          currency_code: "GBP",
        },
        prices: [
          {
            id: "price_02",
            amount: 1299,
            currency_code: "GBP",
          },
        ],
      },
    ],
    images: [],
    status: "published" as const,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "prod_03",
    title: "Strawberry Ice Nic Salt 10ml",
    handle: "strawberry-ice-nic-salt",
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&w=400&q=80",
    variants: [
      {
        id: "variant_03",
        calculated_price: {
          calculated_amount: 499, // £4.99 in pence
          currency_code: "GBP",
        },
        prices: [
          {
            id: "price_03",
            amount: 499,
            currency_code: "GBP",
          },
        ],
      },
    ],
    images: [],
    status: "published" as const,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "prod_04",
    title: "Geek Vape Aegis Legend 2 Kit",
    handle: "geek-vape-aegis-legend-2",
    thumbnail: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&w=400&q=80",
    variants: [
      {
        id: "variant_04",
        calculated_price: {
          calculated_amount: 5999, // £59.99 in pence
          currency_code: "GBP",
        },
        prices: [
          {
            id: "price_04",
            amount: 5999,
            currency_code: "GBP",
          },
        ],
      },
    ],
    images: [],
    status: "published" as const,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]
