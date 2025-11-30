import React, { Suspense } from "react"
import { listProducts } from "@lib/data/products"
import ProductDetailPage from "./ProductDetailPage"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = async ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  // Fetch related products based on collection, tags, etc.
  let relatedProducts: HttpTypes.StoreProduct[] = []
  
  try {
    const queryParams: any = {}
    if (region?.id) {
      queryParams.region_id = region.id
    }
    if (product.collection_id) {
      queryParams.collection_id = [product.collection_id]
    }
    if (product.tags) {
      queryParams.tag_id = product.tags
        .map((t) => t.id)
        .filter(Boolean) as string[]
    }
    queryParams.is_giftcard = false
    queryParams.limit = 8 // Get up to 8 related products

    const { response } = await listProducts({
      queryParams,
      countryCode,
    })

    // Filter out the current product from related products
    relatedProducts = response.products.filter(
      (relatedProduct) => relatedProduct.id !== product.id
    )
  } catch (error) {
    console.error("Error fetching related products:", error)
    // Continue without related products if there's an error
  }

  return (
    <ProductDetailPage 
      product={product} 
      region={region} 
      relatedProducts={relatedProducts}
    />
  )
}

export default ProductTemplate
