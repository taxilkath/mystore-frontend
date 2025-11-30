"use client"

import React, { useState } from "react"
import { HttpTypes } from "@medusajs/types"
import ProductCard from "@modules/home/components/featured-products/ProductCard"
import {
  FunnelIcon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline"

interface CollectionPageProps {
  collection: HttpTypes.StoreCollection & {
    products: HttpTypes.StoreProduct[]
  }
}

export default function CollectionPage({ collection }: CollectionPageProps) {
  // State for mobile filter modal
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  
  // State for sorting
  const [sortBy, setSortBy] = useState("latest")
  
  // State for filters
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState({ min: "", max: "" })

  // Sort options for the dropdown
  const sortOptions = [
    { value: "latest", label: "Latest" },
    { value: "price-low-high", label: "Price: Low to High" },
    { value: "price-high-low", label: "Price: High to Low" },
    { value: "name-a-z", label: "Name: A to Z" },
  ]

  // Mock brand options (in a real app, this would be derived from products)
  const brandOptions = [
    "Vaporesso",
    "SMOK",
    "Geek Vape",
    "Voopoo",
    "Aspire",
    "Innokin",
  ]

  // Handle brand filter changes
  const handleBrandChange = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    )
  }

  // Filter Sidebar Component (Reused for desktop and mobile)
  const FilterSidebar = ({ className = "" }: { className?: string }) => (
    <div className={`space-y-6 ${className}`}>
      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Filters</h3>
        {showMobileFilters && (
          <button
            onClick={() => setShowMobileFilters(false)}
            className="md:hidden p-1 rounded-full hover:bg-slate-800"
          >
            <XMarkIcon className="h-5 w-5 text-gray-400" />
          </button>
        )}
      </div>

      {/* Brand Filter Section */}
      <div className="space-y-3">
        <h4 className="font-medium text-white text-sm uppercase tracking-wider">
          Brand
        </h4>
        <div className="space-y-2">
          {brandOptions.map((brand) => (
            <label
              key={brand}
              className="flex items-center space-x-2 text-sm text-gray-300 hover:text-white cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => handleBrandChange(brand)}
                className="rounded border-gray-600 bg-slate-800 text-primary focus:ring-primary focus:ring-offset-0"
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter Section */}
      <div className="space-y-3">
        <h4 className="font-medium text-white text-sm uppercase tracking-wider">
          Price Range
        </h4>
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Min Price</label>
            <input
              type="number"
              placeholder="£0"
              value={priceRange.min}
              onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Max Price</label>
            <input
              type="number"
              placeholder="£100"
              value={priceRange.max}
              onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <button className="w-full py-2 px-4 bg-accent hover:bg-accent-600 text-white rounded text-sm font-medium transition-colors">
            Apply Price Filter
          </button>
        </div>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => {
          setSelectedBrands([])
          setPriceRange({ min: "", max: "" })
        }}
        className="w-full py-2 px-4 border border-slate-600 hover:border-slate-500 text-gray-300 hover:text-white rounded text-sm transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* 
          TWO-COLUMN LAYOUT:
          - On mobile: Single column, full width
          - On desktop (md+): Two columns with sidebar (1/4) and main content (3/4)
        */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* 
            LEFT COLUMN: Filter Sidebar (Desktop Only - 1/4 width)
            Hidden on mobile, shown as modal instead
          */}
          <div className="hidden md:block md:col-span-1">
            <div className="sticky top-8">
              <FilterSidebar className="bg-slate-800/50 p-6 rounded-lg border border-slate-700/50" />
            </div>
          </div>

          {/* 
            RIGHT COLUMN: Main Content (3/4 width on desktop, full width on mobile)
            Contains: Collection Header, Sorting Controls, Product Grid
          */}
          <div className="md:col-span-3 space-y-6">
            
            {/* Collection Header */}
            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl font-bold text-white">
                {collection.title}
              </h1>
              {collection.description && (
                <p className="text-lg text-gray-300 max-w-3xl">
                  {collection.description}
                </p>
              )}
            </div>

            {/* 
              Sorting & Filtering Controls Bar
              - Mobile: Filter button on left, Sort dropdown on right
              - Desktop: Just sort dropdown on right (filter sidebar is separate)
            */}
            <div className="flex items-center justify-between py-4 border-b border-slate-800">
              
              {/* Mobile Filter Button (shown only on mobile) */}
              <button
                onClick={() => setShowMobileFilters(true)}
                className="md:hidden flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors"
              >
                <FunnelIcon className="h-4 w-4" />
                Filters
              </button>

              {/* Results Count */}
              <div className="hidden md:block text-gray-400 text-sm">
                {collection.products?.length || 0} products
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-slate-800 border border-slate-600 text-white px-4 py-2 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      Sort by: {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* 
              Product Grid
              - Responsive grid: 2 columns on small screens, 3 on larger screens
              - Reuses the ProductCard component from featured products
            */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {collection.products && collection.products.length > 0 ? (
                collection.products.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                  />
                ))
              ) : (
                <div className="col-span-full text-center py-12">
                  <p className="text-gray-400 text-lg">No products found in this collection.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 
        Mobile Filter Modal
        Slides in from the right on mobile when filter button is clicked
      */}
      <div className={`md:hidden fixed inset-0 z-50 ${showMobileFilters ? "" : "pointer-events-none"}`}>
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/50 transition-opacity ${showMobileFilters ? "opacity-100" : "opacity-0"}`}
          onClick={() => setShowMobileFilters(false)}
        />
        {/* Filter Panel */}
        <div
          className={`absolute right-0 top-0 h-full w-80 max-w-[85%] bg-slate-800 shadow-2xl transition-transform duration-300 ${showMobileFilters ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="p-6 h-full overflow-y-auto">
            <FilterSidebar />
          </div>
        </div>
      </div>
    </div>
  )
}

// Mock sample collection for testing purposes
export const sampleCollection: HttpTypes.StoreCollection & {
  products: HttpTypes.StoreProduct[]
} = {
  id: "col_01",
  title: "Premium E-Liquids",
  handle: "premium-e-liquids",
  description: "Discover our carefully curated selection of premium e-liquids from the world's finest manufacturers. Each flavor is crafted with precision and tested for quality.",
  products: [
    {
      id: "prod_01",
      title: "Blue Razz Lemonade - 50ml Shortfill",
      handle: "blue-razz-lemonade-50ml",
      thumbnail: "https://images.unsplash.com/photo-1590301157890-4810ed352733?ixlib=rb-4.0.3&w=400&q=80",
      variants: [
        {
          id: "variant_01",
          calculated_price: {
            calculated_amount: 1299, // £12.99
            currency_code: "GBP",
          },
          prices: [
            {
              id: "price_01",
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
      id: "prod_02",
      title: "Strawberry Ice Nic Salt 10ml",
      handle: "strawberry-ice-nic-salt",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&w=400&q=80",
      variants: [
        {
          id: "variant_02",
          calculated_price: {
            calculated_amount: 499, // £4.99
            currency_code: "GBP",
          },
          prices: [
            {
              id: "price_02",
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
      id: "prod_03",
      title: "Mango Passion Fruit - Premium Series",
      handle: "mango-passion-fruit-premium",
      thumbnail: "https://images.unsplash.com/photo-1595475207225-428b62bda831?ixlib=rb-4.0.3&w=400&q=80",
      variants: [
        {
          id: "variant_03",
          calculated_price: {
            calculated_amount: 1599, // £15.99
            currency_code: "GBP",
          },
          prices: [
            {
              id: "price_03",
              amount: 1599,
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
      title: "Vanilla Custard - 100ml Shortfill",
      handle: "vanilla-custard-100ml",
      thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&w=400&q=80",
      variants: [
        {
          id: "variant_04",
          calculated_price: {
            calculated_amount: 1799, // £17.99
            currency_code: "GBP",
          },
          prices: [
            {
              id: "price_04",
              amount: 1799,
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
      id: "prod_05",
      title: "Mint Chocolate Chip - Nic Salt",
      handle: "mint-chocolate-chip-nic-salt",
      thumbnail: "https://images.unsplash.com/photo-1590301157890-4810ed352733?ixlib=rb-4.0.3&w=400&q=80",
      variants: [
        {
          id: "variant_05",
          calculated_price: {
            calculated_amount: 549, // £5.49
            currency_code: "GBP",
          },
          prices: [
            {
              id: "price_05",
              amount: 549,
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
      id: "prod_06",
      title: "Tropical Fusion - 50ml Shortfill",
      handle: "tropical-fusion-50ml",
      thumbnail: "https://images.unsplash.com/photo-1595475207225-428b62bda831?ixlib=rb-4.0.3&w=400&q=80",
      variants: [
        {
          id: "variant_06",
          calculated_price: {
            calculated_amount: 1399, // £13.99
            currency_code: "GBP",
          },
          prices: [
            {
              id: "price_06",
              amount: 1399,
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
  ],
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
}

