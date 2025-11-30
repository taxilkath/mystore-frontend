import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OrderSummaryProps = {
  order: HttpTypes.StoreOrder
}

const OrderSummary = ({ order }: OrderSummaryProps) => {
  const getAmount = (amount?: number | null) => {
    if (!amount) {
      return
    }

    return convertToLocale({
      amount,
      currency_code: order.currency_code,
    })
  }

  return (
    <div className="mt-2">
      <h2 className="text-base-semi text-primary mb-2">Order Summary</h2>
      <div className="text-small-regular text-secondary-100 my-2">
        <div className="flex items-center justify-between text-base-regular mb-2">
          <span className="font-body font-medium">Subtotal</span>
          <span className="text-text font-body font-semibold">
            {getAmount(order.subtotal)}
          </span>
        </div>
        <div className="flex flex-col gap-y-1">
          {order.discount_total > 0 && (
            <div className="flex items-center justify-between">
              <span className="font-body font-medium">Discount</span>
              <span className="text-accent font-body font-semibold">
                - {getAmount(order.discount_total)}
              </span>
            </div>
          )}
          {order.gift_card_total > 0 && (
            <div className="flex items-center justify-between">
              <span className="font-body font-medium">Discount</span>
              <span className="text-accent font-body font-semibold">
                - {getAmount(order.gift_card_total)}
              </span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="font-body font-medium">Shipping</span>
            <span className="text-text font-body font-semibold">
              {getAmount(order.shipping_total)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-body font-medium">Taxes</span>
            <span className="text-text font-body font-semibold">
              {getAmount(order.tax_total)}
            </span>
          </div>
        </div>
        <div className="h-px w-full border-b border-primary/30 border-dashed my-4" />
        <div className="flex items-center justify-between text-base-regular mb-2">
          <span className="font-body font-semibold text-text">Total</span>
          <span className="text-primary font-headline text-xl font-bold">
            {getAmount(order.total)}
          </span>
        </div>
      </div>
    </div>
  )
}

export default OrderSummary
