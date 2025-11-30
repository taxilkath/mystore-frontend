import { Suspense } from "react"
import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { getCategoryByHandle } from "@lib/data/categories"
import { getCollectionByHandle } from "@lib/data/collections"
import StoreCollectionPage from "./StoreCollectionPage"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"

const StoreTemplate = async ({
  sortBy,
  page,
  countryCode,
  category,
  collection,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
  category?: string
  collection?: string
}) => {
  // Get region for the country
  const region = await getRegion(countryCode)

  if (!region) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-600">Region not found</p>
      </div>
    )
  }

  // Build query params based on category or collection
  const queryParams: any = {
    limit: 100, // Get up to 100 products for the store page
    fields: "*variants.calculated_price,+variants.inventory_quantity,+metadata,+tags,+type,+collection",
    is_giftcard: false, // Exclude gift cards from the store
  }

  // If category is provided, filter by category
  if (category) {
    try {
      const productCategory = await getCategoryByHandle([category])
      if (productCategory?.id) {
        queryParams.category_id = [productCategory.id]
      }
    } catch (error) {
      console.error("Error fetching category:", error)
    }
  }

  // If collection is provided, filter by collection
  if (collection) {
    try {
      const productCollection = await getCollectionByHandle(collection)
      if (productCollection?.id) {
        queryParams.collection_id = [productCollection.id]
      }
    } catch (error) {
      console.error("Error fetching collection:", error)
    }
  }

  // Fetch products from the database
  const { response } = await listProducts({
    regionId: region.id,
    queryParams,
  })

  // Get title and description based on category or collection
  let pageTitle = "All Products"
  let pageDescription = "Discover our complete range of premium vaping products. From beginner-friendly starter kits to advanced devices and premium e-liquids."

  if (category) {
    try {
      const productCategory = await getCategoryByHandle([category])
      if (productCategory) {
        pageTitle = productCategory.name
        pageDescription = productCategory.description || `${productCategory.name} category.`
      }
    } catch (error) {
      // Ignore error, use default
    }
  } else if (collection) {
    try {
      const productCollection = await getCollectionByHandle(collection)
      if (productCollection) {
        pageTitle = productCollection.title
        pageDescription = productCollection.description || `${productCollection.title} collection.`
      }
    } catch (error) {
      // Ignore error, use default
    }
  }

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background">
          <div className="bg-background-light text-white py-12 border-b border-primary/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <div className="h-12 bg-background-card/30 rounded-lg w-64 mx-auto mb-4 animate-pulse"></div>
                <div className="h-6 bg-background-card/20 rounded-lg w-96 mx-auto mb-4 animate-pulse"></div>
              </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <SkeletonProductGrid numberOfProducts={9} />
          </div>
        </div>
      }
    >
      <StoreCollectionPage 
        products={response.products}
        totalCount={response.count}
        pageTitle={pageTitle}
        pageDescription={pageDescription}
      />
    </Suspense>
  )
}

export default StoreTemplate
