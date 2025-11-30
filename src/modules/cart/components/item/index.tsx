"use client"

import { Table, Text, clx } from "@medusajs/ui"
import { updateLineItem } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import CartItemSelect from "@modules/cart/components/cart-item-select"
import ErrorMessage from "@modules/checkout/components/error-message"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Spinner from "@modules/common/icons/spinner"
import Thumbnail from "@modules/products/components/thumbnail"
import { convertToLocale } from "@lib/util/money"
import { useState, useEffect } from "react"
import { MinusIcon, PlusIcon, TruckIcon } from "@heroicons/react/24/outline"
import { StarIcon } from "@heroicons/react/24/solid"

type ItemProps = {
  item: HttpTypes.StoreCartLineItem
  type?: "full" | "preview"
  currencyCode: string
}

const Item = ({ item, type = "full", currencyCode }: ItemProps) => {
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [deliveryDate, setDeliveryDate] = useState<string>("")

  const changeQuantity = async (quantity: number) => {
    setError(null)
    setUpdating(true)

    await updateLineItem({
      lineId: item.id,
      quantity,
    })
      .catch((err) => {
        setError(err.message)
      })
      .finally(() => {
        setUpdating(false)
      })
  }

  // TODO: Update this to grab the actual max inventory
  const maxQtyFromInventory = 10
  const maxQuantity = item.variant?.manage_inventory ? 10 : maxQtyFromInventory

  // Calculate estimated delivery date (client-side to avoid hydration issues)
  useEffect(() => {
    const date = new Date()
    date.setDate(date.getDate() + 5)
    const formatted = date.toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short' 
    })
    setDeliveryDate(formatted)
  }, [])

  // Get product metadata for badges and stock info
  const isBestSeller = item.metadata?.best_seller === "true" || item.variant?.product?.metadata?.best_seller === "true"
  const isPopular = item.metadata?.popular === "true" || item.variant?.product?.metadata?.popular === "true"
  const stockQuantity = item.variant?.inventory_quantity || 0
  const isLowStock = stockQuantity > 0 && stockQuantity <= 5
  const rating = item.metadata?.rating ? parseFloat(String(item.metadata.rating)) : 4.6
  const reviewCount = item.metadata?.review_count ? parseInt(String(item.metadata.review_count)) : 127
  
  // Calculate savings if item has discount
  const originalPrice = item.original_total || item.total
  const currentPrice = item.total
  const itemSavings = originalPrice && currentPrice < originalPrice ? originalPrice - currentPrice : 0

  return (
    <Table.Row className="w-full bg-background-card border-b border-primary/30 py-6 hover:bg-background-light/50 transition-colors duration-200 align-top" data-testid="product-row">
      <Table.Cell className="!pl-6 p-6 w-24 align-top">
        <LocalizedClientLink
          href={`/products/${item.product_handle}`}
          className={clx("flex", {
            "w-16": type === "preview",
            "small:w-24 w-12": type === "full",
          })}
        >
          <Thumbnail
            thumbnail={item.thumbnail}
            images={item.variant?.product?.images}
            size="square"
          />
        </LocalizedClientLink>
      </Table.Cell>

      <Table.Cell className="text-left p-6 align-top">
        <div className="flex items-start gap-2 mb-2 flex-wrap">
          <LocalizedClientLink href={`/products/${item.product_handle}`}>
            <Text
              className="text-lg font-bold text-white font-body hover:text-primary transition-colors block"
              data-testid="product-title"
            >
              {item.product_title}
            </Text>
          </LocalizedClientLink>
          <div className="flex gap-2 flex-wrap">
            {isBestSeller && (
              <span className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded font-semibold font-body whitespace-nowrap">
                🔥 Best Seller
              </span>
            )}
            {itemSavings > 0 && (
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded font-semibold font-body whitespace-nowrap">
                💸 Save {convertToLocale({ amount: itemSavings, currency_code: currencyCode })} today
              </span>
            )}
          </div>
        </div>

        {/* Star Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon
                key={star}
                className={`w-4 h-4 ${
                  star <= Math.round(rating)
                    ? "text-primary fill-primary"
                    : "text-secondary/40"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-secondary-100 font-body font-medium ml-1">
            {rating.toFixed(1)} ({reviewCount})
          </span>
        </div>

        <div className="mb-3">
          <LineItemOptions variant={item.variant} data-testid="product-variant" />
        </div>

        {/* Stock Urgency */}
        {isLowStock && (
          <div className="mb-2">
            <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded font-semibold font-body">
              ⚠️ Only {stockQuantity} left in stock!
            </span>
          </div>
        )}
        {isPopular && !isLowStock && (
          <div className="mb-2">
            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded font-semibold font-body">
              ⚡ Popular item – selling quickly!
            </span>
          </div>
        )}

        {/* Estimated Delivery */}
        {deliveryDate && (
          <div className="flex items-center gap-1 mb-2 text-xs text-secondary-100 font-body font-medium">
            <TruckIcon className="w-3 h-3 text-primary" />
            <span>Est. delivery: {deliveryDate}</span>
          </div>
        )}

        {item.variant?.product?.description && (
          <Text className="text-sm text-secondary-200 mt-2 mb-2 line-clamp-2 font-body block">
            {item.variant.product.description.substring(0, 100)}
            {item.variant.product.description.length > 100 ? "..." : ""}
          </Text>
        )}
        {item.metadata && Object.keys(item.metadata).length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {Object.entries(item.metadata).slice(0, 2).map(([key, value]) => (
              <span key={key} className="text-xs text-secondary/60 bg-background-light px-2 py-1 rounded font-body">
                {key}: {String(value)}
              </span>
            ))}
          </div>
        )}
      </Table.Cell>

      {type === "full" && (
        <Table.Cell className="p-6 w-40 align-top">
          <div className="flex flex-col gap-3 items-start">
            <div className="flex gap-3 items-center">
              <DeleteButton id={item.id} data-testid="product-delete-button" />
              <div className="flex items-center gap-1 bg-background-light border border-primary/20 rounded-lg px-2 py-1.5">
                <button
                  onClick={() => {
                    if (item.quantity > 1) {
                      changeQuantity(item.quantity - 1)
                    }
                  }}
                  disabled={item.quantity <= 1 || updating}
                  className="p-1.5 hover:bg-background-card rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
                  aria-label="Decrease quantity"
                >
                  <MinusIcon className="w-5 h-5 text-white" />
                </button>
                <input
                  type="number"
                  min="1"
                  max={maxQuantity}
                  value={item.quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1
                    if (val >= 1 && val <= maxQuantity) {
                      changeQuantity(val)
                    }
                  }}
                  className="w-14 text-center bg-transparent text-white font-body font-bold text-base border-none focus:outline-none focus:ring-0"
                  disabled={updating}
                />
                <button
                  onClick={() => {
                    if (item.quantity < maxQuantity) {
                      changeQuantity(item.quantity + 1)
                    }
                  }}
                  disabled={item.quantity >= maxQuantity || updating}
                  className="p-1.5 hover:bg-background-card rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
                  aria-label="Increase quantity"
                >
                  <PlusIcon className="w-5 h-5 text-white" />
                </button>
              </div>
              {updating && <Spinner />}
            </div>
            <ErrorMessage error={error} data-testid="product-error-message" />
          </div>
        </Table.Cell>
      )}

      {type === "full" && (
        <Table.Cell className="hidden small:table-cell p-6 w-32 align-top text-right">
          <LineItemUnitPrice
            item={item}
            style="tight"
            currencyCode={currencyCode}
          />
        </Table.Cell>
      )}

      <Table.Cell className="!pr-6 p-6 w-32 align-top">
        <div
          className={clx("flex flex-col items-end", {
            "h-full justify-center": type === "preview",
          })}
        >
          {type === "preview" && (
            <span className="flex gap-x-1 mb-2">
              <Text className="text-secondary">{item.quantity}x </Text>
              <LineItemUnitPrice
                item={item}
                style="tight"
                currencyCode={currencyCode}
              />
            </span>
          )}
          <LineItemPrice
            item={item}
            style="tight"
            currencyCode={currencyCode}
          />
        </div>
      </Table.Cell>
    </Table.Row>
  )
}

export default Item
