import { Heading, Text } from "@medusajs/ui"
import { ArrowUpRightMini } from "@medusajs/icons"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

const EmptyCartMessage = () => {
  return (
    <div
      className="py-24 px-6 sm:px-10 flex flex-col items-center justify-center text-center bg-background-card/95 border border-primary/20 rounded-2xl shadow-2xl gap-6"
      data-testid="empty-cart-message"
    >
      <div className="inline-flex items-center justify-center rounded-full border border-primary/40 bg-background-light/80 px-4 py-1 text-xs font-semibold tracking-wide text-secondary-100 uppercase">
        AuraVapour Cart
      </div>
      <Heading
        level="h1"
        className="text-3xl-regular sm:text-3xl-semi text-primary font-headline"
      >
        Your cart is feeling a little light
      </Heading>
      <Text className="text-base-regular max-w-xl text-secondary-100">
        You don&apos;t have anything in your cart yet. Discover rich flavours,
        sleek devices, and premium vape essentials curated just for you.
      </Text>
      <LocalizedClientLink
        href="/store"
        className="inline-flex items-center gap-2 vape-btn-primary mt-2"
      >
        <span className="text-sm font-semibold">Explore products</span>
        <ArrowUpRightMini className="w-4 h-4" />
      </LocalizedClientLink>
    </div>
  )
}

export default EmptyCartMessage
