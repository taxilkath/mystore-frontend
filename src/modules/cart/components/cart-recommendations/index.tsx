import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { HttpTypes } from "@medusajs/types"
import ProductPreview from "@modules/products/components/product-preview"
import { Heading } from "@medusajs/ui"

type CartRecommendationsProps = {
  cart: HttpTypes.StoreCart
  countryCode: string
}

const CartRecommendations = async ({ cart, countryCode }: CartRecommendationsProps) => {
  const region = await getRegion(countryCode)
  
  if (!region || !cart?.items?.length) {
    return null
  }

  // Get collection IDs from cart items
  const collectionIds = cart.items
    .map(item => item.variant?.product?.collection_id)
    .filter(Boolean) as string[]

  // Get tag IDs from cart items
  const tagIds = cart.items
    .flatMap(item => item.variant?.product?.tags?.map(t => t.id) || [])
    .filter(Boolean) as string[]

  // Get product IDs already in cart to exclude them
  const cartProductIds = cart.items.map(item => item.variant?.product?.id).filter(Boolean)

  try {
    const queryParams: any = {
      limit: 4,
      is_giftcard: false,
    }

    // Try to get products from same collections or tags
    if (collectionIds.length > 0) {
      queryParams.collection_id = collectionIds.slice(0, 1) // Use first collection
    } else if (tagIds.length > 0) {
      queryParams.tag_id = tagIds.slice(0, 2) // Use first 2 tags
    }

    const { response } = await listProducts({
      queryParams,
      countryCode,
    })

    // Filter out products already in cart
    const recommendations = response.products
      .filter(product => !cartProductIds.includes(product.id))
      .slice(0, 4)

    if (recommendations.length === 0) {
      return null
    }

    return (
      <div className="mt-8 pt-8 border-t border-primary/30">
        <Heading level="h2" className="text-xl font-bold text-primary font-headline mb-6">
          You May Also Like
        </Heading>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {recommendations.map((product) => (
            <div key={product.id} className="transform transition-transform hover:scale-105">
              <ProductPreview product={product} region={region} />
            </div>
          ))}
        </div>
      </div>
    )
  } catch (error) {
    console.error("Error fetching recommendations:", error)
    return null
  }
}

export default CartRecommendations

