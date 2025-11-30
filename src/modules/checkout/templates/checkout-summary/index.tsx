import { Heading } from "@medusajs/ui"

import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"

const CheckoutSummary = ({ cart }: { cart: any }) => {
  return (
    <div className="sticky top-0 flex flex-col-reverse small:flex-col gap-y-8 py-8 small:py-0">
      <div className="w-full bg-background-card border border-primary/10 rounded-lg p-6 flex flex-col">
        <Divider className="my-6 small:hidden border-primary/20" />
        <Heading
          level="h2"
          className="flex flex-row text-3xl-regular items-baseline text-primary font-headline"
        >
          In your Cart
        </Heading>
        <Divider className="my-6 border-primary/20" />
        <CartTotals totals={cart} />
        <ItemsPreviewTemplate cart={cart} />
        <div className="my-6">
          <DiscountCode cart={cart} />
        </div>
      </div>
    </div>
  )
}

export default CheckoutSummary
