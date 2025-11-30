"use client"

import React, { useState, useEffect, useRef } from "react"
import { useSearchParams } from "next/navigation"
import { HttpTypes } from "@medusajs/types"
import ProductCard from "@modules/home/components/featured-products/ProductCard"
import {
  FunnelIcon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"

interface StoreCollectionPageProps {
  products: HttpTypes.StoreProduct[]
  totalCount?: number
  pageTitle?: string
  pageDescription?: string
}

export default function StoreCollectionPage({ products, totalCount, pageTitle = "All Products", pageDescription = "Discover our complete range of premium vaping products. From beginner-friendly starter kits to advanced devices and premium e-liquids." }: StoreCollectionPageProps) {
  const searchParams = useSearchParams()
  const prevProductsRef = useRef<string>("")
  
  // State for mobile filter modal
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  
  // State for sorting
  const [sortBy, setSortBy] = useState("latest")
  
  // State for filters
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState({ min: "", max: "" })
  
  // State for loading and animation
  const [isLoading, setIsLoading] = useState(true)
  const [showProducts, setShowProducts] = useState(false)

  // Handle loading state when URL params change (navigation to new category/collection)
  useEffect(() => {
    const urlKey = searchParams.toString()
    const currentProductsKey = products.map(p => p.id).join(",")
    
    // If URL changed or products changed, show loading
    if (prevProductsRef.current && prevProductsRef.current !== currentProductsKey) {
      setIsLoading(true)
      setShowProducts(false)
      
      // Show loading for a brief moment, then fade in products
      const timer = setTimeout(() => {
        setIsLoading(false)
        setTimeout(() => setShowProducts(true), 50)
      }, 400)

      prevProductsRef.current = currentProductsKey
      return () => clearTimeout(timer)
    } else {
      // Initial load or same products - show immediately
      prevProductsRef.current = currentProductsKey
      setIsLoading(false)
      setShowProducts(true)
    }
  }, [products, searchParams])

  // Sort options for the dropdown
  const sortOptions = [
    { value: "latest", label: "Latest" },
    { value: "price-low-high", label: "Price: Low to High" },
    { value: "price-high-low", label: "Price: High to Low" },
    { value: "name-a-z", label: "Name: A to Z" },
  ]

  // Extract unique brands from products
  const brandOptions = Array.from(
    new Set(
      products
        .map(product => product.metadata?.brand || product.collection?.title)
        .filter(Boolean)
    )
  ).slice(0, 10) // Limit to 10 brands

  // Extract unique categories from products
  const categoryOptions = Array.from(
    new Set(
      products
        .map(product => product.type?.value || product.collection?.title)
        .filter(Boolean)
    )
  ).slice(0, 8) // Limit to 8 categories

  // Handle brand filter changes
  const handleBrandChange = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) 
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    )
  }

  // Handle category filter changes
  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    )
  }

  // Filter and sort products based on current selections
  const getFilteredAndSortedProducts = () => {
    let filtered = [...products]

    // Apply brand filter
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(product => {
        const productBrand = product.metadata?.brand || product.collection?.title
        return productBrand && selectedBrands.includes(productBrand)
      })
    }

    // Apply category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(product => {
        const productCategory = product.type?.value || product.collection?.title
        return productCategory && selectedCategories.includes(productCategory)
      })
    }

    // Apply price range filter
    if (priceRange.min || priceRange.max) {
      filtered = filtered.filter(product => {
        const price = product.variants?.[0]?.calculated_price?.calculated_amount || 
                      product.variants?.[0]?.prices?.[0]?.amount || 0
        const priceInPounds = price / 100
        
        const min = priceRange.min ? parseFloat(priceRange.min) : 0
        const max = priceRange.max ? parseFloat(priceRange.max) : Infinity
        
        return priceInPounds >= min && priceInPounds <= max
      })
    }

    // Apply sorting
    switch (sortBy) {
      case "price-low-high":
        filtered.sort((a, b) => {
          const priceA = a.variants?.[0]?.calculated_price?.calculated_amount || 
                         a.variants?.[0]?.prices?.[0]?.amount || 0
          const priceB = b.variants?.[0]?.calculated_price?.calculated_amount || 
                         b.variants?.[0]?.prices?.[0]?.amount || 0
          return priceA - priceB
        })
        break
      case "price-high-low":
        filtered.sort((a, b) => {
          const priceA = a.variants?.[0]?.calculated_price?.calculated_amount || 
                         a.variants?.[0]?.prices?.[0]?.amount || 0
          const priceB = b.variants?.[0]?.calculated_price?.calculated_amount || 
                         b.variants?.[0]?.prices?.[0]?.amount || 0
          return priceB - priceA
        })
        break
      case "name-a-z":
        filtered.sort((a, b) => a.title.localeCompare(b.title))
        break
      case "latest":
      default:
        filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        break
    }

    return filtered
  }

  const filteredProducts = getFilteredAndSortedProducts()

  return (
    <div className="min-h-screen bg-background">
             {/* Page Header */}
       <div className="bg-background-light text-white py-12 border-b border-primary/20">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center">
             <h1 className="text-4xl lg:text-5xl font-headline font-bold mb-4 text-primary">
               {pageTitle}
             </h1>
             <p className="text-lg text-secondary max-w-2xl mx-auto">
               {pageDescription}
             </p>
             
             {/* Free UK Delivery Message */}
             <div className="mt-6 mb-4">
               <p className="text-accent font-semibold text-lg">
                 🚚 Free UK Delivery Over £20
               </p>
             </div>
             
             {totalCount && (
               <p className="mt-4 text-secondary/70">
                 {totalCount} products available
               </p>
             )}
           </div>
         </div>
       </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-4 lg:gap-8">
          {/* Desktop Sidebar - Filters */}
          <div className="lg:col-span-1">
            <div className="bg-background-card border border-primary/20 rounded-lg shadow-lg p-6 sticky top-4">
              <h3 className="text-lg font-semibold text-white mb-4 font-headline">Filters</h3>
              
              {/* Categories Filter */}
              {categoryOptions.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-white mb-3 font-body">Categories</h4>
                  <div className="space-y-2">
                    {categoryOptions.map((category) => (
                      <label key={category} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(category)}
                          onChange={() => handleCategoryChange(category)}
                          className="rounded border-secondary/30 text-primary focus:ring-primary bg-background-light"
                        />
                        <span className="ml-2 text-sm text-secondary">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Brand Filter */}
              {brandOptions.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-white mb-3 font-body">Brand</h4>
                  <div className="space-y-2">
                    {brandOptions.map((brand) => (
                      <label key={brand} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => handleBrandChange(brand)}
                          className="rounded border-secondary/30 text-primary focus:ring-primary bg-background-light"
                        />
                        <span className="ml-2 text-sm text-secondary">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Price Range Filter */}
              <div>
                <h4 className="text-sm font-medium text-white mb-3 font-body">Price Range</h4>
                <div className="flex space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={priceRange.min}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                    className="w-full px-3 py-2 border border-secondary/30 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent bg-background-light text-white"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={priceRange.max}
                    onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                    className="w-full px-3 py-2 border border-secondary/30 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent bg-background-light text-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Main Content */}
          <div className="lg:col-span-3">
            {/* Sorting Bar */}
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-secondary">
                Showing {filteredProducts.length} of {products.length} products
              </p>
              <div className="flex items-center space-x-2">
                <label htmlFor="sort" className="text-sm font-medium text-white font-body">
                  Sort by:
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-secondary/30 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary focus:border-transparent bg-background-light text-white"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {isLoading ? (
              <SkeletonProductGrid numberOfProducts={9} />
            ) : (
              <div className={`grid grid-cols-2 lg:grid-cols-3 gap-6 transition-opacity duration-500 ${showProducts ? 'opacity-100' : 'opacity-0'}`}>
                {filteredProducts.map((product, index) => (
                  <div 
                    key={product.id} 
                    className="bg-background-card border border-primary/20 rounded-lg shadow-lg overflow-hidden hover:border-primary/40 transition-all duration-300"
                    style={{
                      animation: showProducts ? `fadeInUp 0.5s ease-out ${index * 0.05}s both` : 'none'
                    }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}

            {/* No products found message */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-secondary mb-4">No products found matching your filters</p>
                <button
                  onClick={() => {
                    setSelectedBrands([])
                    setSelectedCategories([])
                    setPriceRange({ min: "", max: "" })
                    setSortBy("latest")
                  }}
                  className="text-primary hover:text-accent font-medium"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          {/* Mobile Filter Button & Sort */}
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={() => setShowMobileFilters(true)}
              className="flex items-center space-x-2 px-4 py-2 border border-primary/20 rounded-lg bg-background-card text-white hover:border-primary/40 transition-colors"
            >
              <FunnelIcon className="w-5 h-5" />
              <span>Filters</span>
            </button>
            
            <div className="flex items-center space-x-2">
              <label htmlFor="mobile-sort" className="text-sm font-medium text-white font-body">
                Sort:
              </label>
              <select
                id="mobile-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-secondary/30 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary focus:border-transparent bg-background-light text-white"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile Products Grid */}
          {isLoading ? (
            <SkeletonProductGrid numberOfProducts={6} />
          ) : (
            <div className={`grid grid-cols-2 gap-4 transition-opacity duration-500 ${showProducts ? 'opacity-100' : 'opacity-0'}`}>
              {filteredProducts.map((product, index) => (
                <div 
                  key={product.id} 
                  className="bg-background-card border border-primary/20 rounded-lg shadow-lg overflow-hidden hover:border-primary/40 transition-all duration-300"
                  style={{
                    animation: showProducts ? `fadeInUp 0.5s ease-out ${index * 0.05}s both` : 'none'
                  }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

          {/* Mobile No products found message */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-secondary mb-4">No products found</p>
              <button
                onClick={() => {
                  setSelectedBrands([])
                  setSelectedCategories([])
                  setPriceRange({ min: "", max: "" })
                  setSortBy("latest")
                }}
                className="text-primary hover:text-accent font-medium"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Mobile Filter Modal */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-50 lg:hidden">
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black bg-opacity-50"
              onClick={() => setShowMobileFilters(false)}
            ></div>
            
            {/* Modal */}
            <div className="fixed inset-x-0 bottom-0 bg-white rounded-t-lg shadow-lg max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-center p-4 border-b">
                <h3 className="text-lg font-semibold">Filters</h3>
                <button onClick={() => setShowMobileFilters(false)}>
                  <XMarkIcon className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-4 space-y-6">
                {/* Mobile Categories Filter */}
                {categoryOptions.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-slate-900 mb-3">Categories</h4>
                    <div className="space-y-2">
                      {categoryOptions.map((category) => (
                        <label key={category} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(category)}
                            onChange={() => handleCategoryChange(category)}
                            className="rounded border-gray-300 text-primary focus:ring-primary"
                          />
                          <span className="ml-2 text-sm text-slate-700">{category}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Mobile Brand Filter */}
                {brandOptions.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-slate-900 mb-3">Brand</h4>
                    <div className="space-y-2">
                      {brandOptions.map((brand) => (
                        <label key={brand} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={selectedBrands.includes(brand)}
                            onChange={() => handleBrandChange(brand)}
                            className="rounded border-gray-300 text-primary focus:ring-primary"
                          />
                          <span className="ml-2 text-sm text-slate-700">{brand}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Mobile Price Range Filter */}
                <div>
                  <h4 className="text-sm font-medium text-slate-900 mb-3">Price Range</h4>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
              
              <div className="p-4 border-t">
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-600 transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
