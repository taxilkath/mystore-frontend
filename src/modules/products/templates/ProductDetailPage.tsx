"use client"

import React, { useState, useEffect } from "react"
import Image from "next/image"
import { addToCart } from "@lib/data/cart"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ProductCard from "@modules/home/components/featured-products/ProductCard"
import { StarIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline"
import { StarIcon as SolidStarIcon } from "@heroicons/react/24/solid"
import { HttpTypes } from "@medusajs/types"
import { useParams } from "next/navigation"
import { getSafeImageSrc } from "@lib/util/image"

interface ProductDetailPageProps {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  relatedProducts?: HttpTypes.StoreProduct[]
}

// Main Product Detail Page Component
export default function ProductDetailPage({ 
  product, 
  region, 
  relatedProducts = [] 
}: ProductDetailPageProps) {
  const params = useParams()
  const countryCode = params.countryCode as string

  // State for image gallery - tracks which image is currently displayed
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  
  // State for product options - tracks user selections for each option
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  
  // State for quantity selector
  const [quantity, setQuantity] = useState(1)
  
  // State for active tab in the detailed information section
  const [activeTab, setActiveTab] = useState("description")
  
  // State for add to cart loading
  const [isAdding, setIsAdding] = useState(false)
  
  // State for selected variant
  const [selectedVariant, setSelectedVariant] = useState<HttpTypes.StoreProductVariant | null>(null)

  // Initialize with first variant or find matching variant based on selected options
  useEffect(() => {
    if (!product.variants?.length) return

    // If no options selected, use first variant
    if (Object.keys(selectedOptions).length === 0) {
      setSelectedVariant(product.variants[0])
      return
    }

    // Find variant that matches selected options
    const matchingVariant = product.variants.find(variant => {
      if (!variant.options) return false
      
      return Object.entries(selectedOptions).every(([optionId, valueId]) => {
        return variant.options?.some(option => 
          option.option_id === optionId && option.id === valueId
        )
      })
    })

    setSelectedVariant(matchingVariant || product.variants[0])
  }, [selectedOptions, product.variants])

  // Format price from lowest denomination (pence) to display format (£X.XX)
  const formatPrice = (amount: number, currencyCode = "GBP") => {
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: currencyCode,
    }).format(amount / 100)
  }

  // Handle option selection - updates state when user selects color, size, etc.
  const handleOptionSelect = (optionId: string, valueId: string) => {
    setSelectedOptions(prev => ({
      ...prev,
      [optionId]: valueId
    }))
  }

  // Handle quantity changes with bounds checking
  const updateQuantity = (change: number) => {
    setQuantity(prev => Math.max(1, prev + change))
  }

  // Handle add to cart - integrate with MedusaJS cart functionality
  const handleAddToCart = async () => {
    if (!selectedVariant?.id) return

    setIsAdding(true)

    try {
      await addToCart({
        variantId: selectedVariant.id,
        quantity,
        countryCode,
      })
      
      // Optional: Show success message or redirect
      console.log("Product added to cart successfully!")
    } catch (error) {
      console.error("Error adding to cart:", error)
      // Optional: Show error message to user
    } finally {
      setIsAdding(false)
    }
  }

  // Get the primary product price for display
  const primaryPrice = selectedVariant?.calculated_price?.calculated_amount || 0

  // Get product images - handle both thumbnail and images array
  const productImages = product.images?.length 
    ? product.images 
    : product.thumbnail 
      ? [{ url: product.thumbnail, alt: product.title }]
      : []

  // Check if product is in stock
  const isInStock = selectedVariant ? 
    (selectedVariant.inventory_quantity ?? 0) > 0 : 
    (product.variants?.[0]?.inventory_quantity ?? 0) > 0

  return (
    <div className="min-h-screen bg-background">
      {/* Main Product Section - Two Column Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          
          {/* LEFT COLUMN: Image Gallery */}
          <div className="space-y-4">
            {/* Main Product Image */}
            <div className="aspect-square bg-background-card border border-primary/10 rounded-lg shadow-lg overflow-hidden">
              {productImages[selectedImageIndex] ? (
                <Image
                  src={getSafeImageSrc(productImages[selectedImageIndex].url)}
                  alt={product.title}
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-background-light flex items-center justify-center">
                  <span className="text-secondary">No image available</span>
                </div>
              )}
            </div>
            
            {/* Thumbnail Gallery */}
            {productImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square bg-background-card rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImageIndex === index 
                        ? "border-primary ring-2 ring-primary/20" 
                        : "border-secondary/30 hover:border-primary/50"
                    }`}
                  >
                    <Image
                      src={getSafeImageSrc(image.url)}
                      alt={`${product.title} view ${index + 1}`}
                      width={150}
                      height={150}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Purchase Details */}
          <div className="space-y-6">
            {/* Product Title */}
            <div>
              <h1 className="text-3xl lg:text-4xl font-headline font-bold text-white mb-2">
                {product.title}
              </h1>
              {product.subtitle && (
                <p className="text-lg text-secondary font-body">{product.subtitle}</p>
              )}
            </div>

            {/* Price */}
            <div className="text-3xl font-headline font-bold text-primary">
              {formatPrice(primaryPrice)}
            </div>

            {/* Product Options - Dynamic rendering based on product.options */}
            {product.options && product.options.length > 0 && (
              <div className="space-y-4">
                {product.options.map((option) => (
                  <div key={option.id}>
                    <label className="block text-sm font-medium text-white mb-2 font-body">
                      {option.title}
                    </label>
                    
                    {/* Render options as button group */}
                    <div className="flex flex-wrap gap-2">
                      {option.values?.map((value) => (
                        <button
                          key={value.id}
                          onClick={() => handleOptionSelect(option.id, value.id)}
                          className={`px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all ${
                            selectedOptions[option.id] === value.id
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-secondary/30 bg-background-card text-secondary hover:border-primary/50 hover:text-primary"
                          }`}
                        >
                          {value.value}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Selected Variant Info */}
            {selectedVariant && (
              <div className="text-sm text-secondary">
                <p>SKU: {selectedVariant.sku || 'N/A'}</p>
                {selectedVariant.inventory_quantity !== null && (
                  <p>Stock: {selectedVariant.inventory_quantity} available</p>
                )}
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <label className="block text-sm font-medium text-white mb-2 font-body">
                Quantity
              </label>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => updateQuantity(-1)}
                  className="p-2 rounded-lg border border-secondary/30 bg-background-card text-white hover:bg-background-light hover:border-primary/50 transition-colors"
                  disabled={quantity <= 1}
                >
                  <MinusIcon className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center border border-secondary/30 bg-background-card text-white rounded-lg py-2 focus:border-primary focus:ring-1 focus:ring-primary"
                  min="1"
                />
                <button
                  onClick={() => updateQuantity(1)}
                  className="p-2 rounded-lg border border-secondary/30 bg-background-card text-white hover:bg-background-light hover:border-primary/50 transition-colors"
                >
                  <PlusIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={!isInStock || !selectedVariant || isAdding}
              className={`w-full font-semibold py-4 px-8 rounded-lg shadow-lg transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-accent/50 ${
                !isInStock || !selectedVariant
                  ? "bg-gray-400 text-gray-200 cursor-not-allowed"
                  : isAdding
                  ? "bg-accent/70 text-white cursor-wait"
                  : "bg-gradient-to-r from-accent via-accent-400 to-accent-600 text-white hover:shadow-xl hover:scale-105 hover:brightness-110"
              }`}
            >
              {isAdding 
                ? "Adding to Cart..." 
                : !isInStock 
                  ? "Out of Stock" 
                  : !selectedVariant 
                    ? "Select Options"
                    : "Add to Basket"
              }
            </button>

            {/* Short Description */}
            {product.description && (
              <div className="prose prose-slate max-w-none">
                <p className="text-secondary font-body">
                  {product.description.length > 200 
                    ? `${product.description.substring(0, 200)}...` 
                    : product.description
                  }
                </p>
              </div>
            )}

            {/* Trust Signals */}
            <div className="border-t border-primary/20 pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2 text-sm text-secondary">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Free UK delivery over £20</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-secondary">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Authentic products only</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-secondary">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span>Expert customer support</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-secondary">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span>30-day return policy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Information Section - Tabbed Interface */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-background-card border border-primary/10 rounded-lg shadow-lg overflow-hidden">
          {/* Tab Navigation */}
          <div className="border-b border-primary/20">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {[
                { id: "description", label: "Description" },
                { id: "specifications", label: "Specifications" },
                { id: "reviews", label: "Reviews" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors font-body ${
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-secondary hover:text-white hover:border-secondary/30"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === "description" && (
              <div className="prose prose-slate max-w-none">
                <div 
                  className="text-secondary font-body"
                  dangerouslySetInnerHTML={{ __html: product.description || "No description available." }} 
                />
              </div>
            )}

            {activeTab === "specifications" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 font-headline">Product Details</h3>
                  <dl className="space-y-3">
                    {product.weight && (
                      <div className="flex justify-between">
                        <dt className="text-secondary">Weight</dt>
                        <dd className="text-white">{product.weight}g</dd>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <dt className="text-secondary">SKU</dt>
                      <dd className="text-white">{product.handle}</dd>
                    </div>
                    {product.material && (
                      <div className="flex justify-between">
                        <dt className="text-secondary">Material</dt>
                        <dd className="text-white">{product.material}</dd>
                      </div>
                    )}
                    {product.origin_country && (
                      <div className="flex justify-between">
                        <dt className="text-secondary">Origin</dt>
                        <dd className="text-white">{product.origin_country}</dd>
                      </div>
                    )}
                    {product.metadata && Object.entries(product.metadata).map(([key, value]) => (
                      <div key={key} className="flex justify-between">
                        <dt className="text-secondary capitalize">{key.replace(/_/g, " ")}</dt>
                        <dd className="text-white">{String(value)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4 font-headline">Shipping & Returns</h3>
                  <div className="space-y-3 text-sm text-secondary">
                    <p>• Free UK delivery on orders over £20</p>
                    <p>• Next day delivery available</p>
                    <p>• 30-day return policy</p>
                    <p>• Age verification required (18+)</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div>
                <div className="flex items-center mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <SolidStarIcon
                        key={i}
                        className={`w-5 h-5 ${i < 4 ? "text-yellow-400" : "text-secondary/30"}`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-secondary">4.0 out of 5 (24 reviews)</span>
                </div>
                
                <div className="space-y-6">
                  {/* Sample Review */}
                  <div className="border-b border-primary/20 pb-6">
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <SolidStarIcon
                            key={i}
                            className={`w-4 h-4 ${i < 5 ? "text-yellow-400" : "text-secondary/30"}`}
                          />
                        ))}
                      </div>
                      <span className="ml-2 font-medium text-white">John D.</span>
                      <span className="ml-2 text-sm text-secondary">Verified Purchase</span>
                    </div>
                    <p className="text-secondary">
                      "Excellent product quality and fast delivery. Would definitely recommend to other vapers!"
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <button className="inline-flex items-center px-4 py-2 border border-primary/50 rounded-lg text-primary hover:bg-primary/10 transition-colors">
                      Load More Reviews
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-2xl font-bold text-white mb-8 text-center font-headline">You Might Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} product={relatedProduct} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
