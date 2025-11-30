import { Button } from "@medusajs/ui"
import { useMemo } from "react"

import Thumbnail from "@modules/products/components/thumbnail"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OrderCardProps = {
  order: HttpTypes.StoreOrder
}

const OrderCard = ({ order }: OrderCardProps) => {
  const numberOfLines = useMemo(() => {
    return (
      order.items?.reduce((acc, item) => {
        return acc + item.quantity
      }, 0) ?? 0
    )
  }, [order])

  const numberOfProducts = useMemo(() => {
    return order.items?.length ?? 0
  }, [order])

  const firstItem = order.items?.[0]

  return (
    <div
      className="bg-background-card border border-primary/20 rounded-xl px-4 py-4 sm:px-6 sm:py-4 flex flex-col gap-3 shadow-lg hover:border-primary/40 hover:shadow-xl transition-all duration-200"
      data-testid="order-card"
    >
      {/* Top row: basic order info */}
      <div className="flex flex-col small:flex-row small:items-center small:justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="uppercase text-small-regular text-secondary-100 tracking-wide">
            Order
          </span>
          <span className="text-large-semi text-text">
            #<span data-testid="order-display-id">{order.display_id}</span>
          </span>
        </div>
        <div className="flex items-center flex-wrap gap-2 text-small-regular text-secondary-100">
          <span data-testid="order-created-at">
            {new Date(order.created_at).toDateString()}
          </span>
          <span className="w-px h-4 bg-secondary/40" />
          <span className="font-semibold text-text" data-testid="order-amount">
            {convertToLocale({
              amount: order.total,
              currency_code: order.currency_code,
            })}
          </span>
          <span className="w-px h-4 bg-secondary/40" />
          <span>{`${numberOfLines} ${numberOfLines > 1 ? "items" : "item"}`}</span>
        </div>
      </div>

      {/* Middle row: compact product preview in a row */}
      {firstItem && (
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-lg overflow-hidden bg-background-light border border-secondary/40 flex-shrink-0">
            <Thumbnail thumbnail={firstItem.thumbnail} images={[]} size="square" />
          </div>
          <div className="flex flex-col flex-1 text-small-regular text-secondary-100">
            <span className="text-text font-semibold" data-testid="item-title">
              {firstItem.title}
            </span>
            <span className="mt-0.5">
              x <span data-testid="item-quantity">{firstItem.quantity}</span>
              {numberOfProducts > 1 && (
                <span className="ml-2 text-secondary-100">
                  · + {numberOfProducts - 1} more product
                  {numberOfProducts - 1 > 1 ? "s" : ""}
                </span>
              )}
            </span>
          </div>
          <div className="hidden small:flex items-center">
            <LocalizedClientLink href={`/account/orders/details/${order.id}`}>
              <Button
                data-testid="order-details-link"
                variant="secondary"
                className="border border-primary/50 hover:bg-primary hover:text-background transition-colors"
              >
                See details
              </Button>
            </LocalizedClientLink>
          </div>
        </div>
      )}

      {/* Mobile button row */}
      <div className="flex small:hidden justify-end">
        <LocalizedClientLink href={`/account/orders/details/${order.id}`}>
          <Button
            data-testid="order-details-link"
            variant="secondary"
            className="border border-primary/50 text-text hover:bg-primary hover:text-background transition-colors w-full"
          >
            See details
          </Button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default OrderCard
