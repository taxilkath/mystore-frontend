import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products/FeaturedProducts"
import TrustSignals from "@modules/home/components/trust-signals/TrustSignals"
import NewsletterSignup from "@modules/home/components/newsletter-signup/NewsletterSignup"
import UserReviews from "@modules/home/components/user-reviews"
import VapeBanner from "@modules/home/components/banner"
import Hero from "@modules/home/components/hero"
import { listCollections } from "@lib/data/collections"
import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Medusa Next.js Starter Template",
  description:
    "A performant frontend ecommerce starter template with Next.js 15 and Medusa.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  // Fetch real products from your MedusaJS backend
  const { response: { products } } = await listProducts({
    regionId: region?.id,
    queryParams: {
      limit: 8, // Show 8 featured products
      fields: "*variants.calculated_price,+variants.inventory_quantity,+metadata,+tags",
    },
  })

  if (!collections || !region) {
    return null
  }

  return (
    <>
      <Hero />
      <VapeBanner />
      <FeaturedProducts products={products} />
      <UserReviews />
      <TrustSignals />
      <NewsletterSignup />
    </>
  )
}
