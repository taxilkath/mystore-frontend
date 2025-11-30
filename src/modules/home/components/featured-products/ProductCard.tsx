"use client"

import React from "react"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { getSafeImageSrc } from "@lib/util/image"

interface ProductCardProps {
  product: HttpTypes.StoreProduct
}

export default function ProductCard({ product }: ProductCardProps) {
  // Format price from lowest denomination to currency string
  // MedusaJS stores prices in lowest denomination (e.g., 1499 for £14.99)
  const formatPrice = (amount: number, currencyCode: string = "GBP") => {
    const price = amount / 100 // Convert from pence to pounds
    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: currencyCode,
    }).format(price)
  }

  // Get the product's price from the first variant's first price
  // This assumes products have at least one variant with at least one price
  const getProductPrice = () => {
    if (
      product.variants &&
      product.variants.length > 0 &&
      product.variants[0].calculated_price
    ) {
      const calculatedPrice = product.variants[0].calculated_price
      return formatPrice(
        calculatedPrice.calculated_amount || 0,
        calculatedPrice.currency_code || "GBP"
      )
    }
    return "Price unavailable"
  }

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block bg-slate-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden"
    >
      {/* Product Image */}
      <div className="aspect-square overflow-hidden bg-slate-700">
        {product.thumbnail ? (
          <img
            src={getSafeImageSrc(product.thumbnail)}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          // Fallback for products without images
          <div className="w-full h-full flex items-center justify-center bg-slate-700 text-slate-400">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-2 bg-slate-600 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <span className="text-xs">No Image</span>
            </div>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-4">
        {/* Product Title */}
        <h3 className="text-slate-200 font-medium text-sm md:text-base mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {product.title}
        </h3>

        {/* Product Price */}
        <div className="flex items-center justify-between">
          <span className="text-primary font-semibold text-lg">
            {getProductPrice()}
          </span>
          
          {/* Optional: "Quick View" indicator on hover */}
          <span className="text-xs text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
            View Details →
          </span>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
