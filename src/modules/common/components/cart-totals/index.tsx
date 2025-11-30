"use client"

import { convertToLocale } from "@lib/util/money"
import React from "react"

type CartTotalsProps = {
  totals: {
    total?: number | null
    subtotal?: number | null
    tax_total?: number | null
    shipping_total?: number | null
    discount_total?: number | null
    gift_card_total?: number | null
    currency_code: string
    shipping_subtotal?: number | null
  }
}

const CartTotals: React.FC<CartTotalsProps> = ({ totals }) => {
  const {
    currency_code,
    total,
    subtotal,
    tax_total,
    discount_total,
    gift_card_total,
    shipping_subtotal,
  } = totals

  return (
    <div>
      <div className="flex flex-col gap-y-4 txt-medium text-secondary-100">
        <div className="flex items-center justify-between">
          <span className="flex gap-x-1 items-center font-body font-medium">
            Subtotal (excl. shipping and taxes)
          </span>
          <span data-testid="cart-subtotal" data-value={subtotal || 0} className="text-white font-body font-semibold">
            {convertToLocale({ amount: subtotal ?? 0, currency_code })}
          </span>
        </div>
        {!!discount_total && (
          <div className="flex items-center justify-between">
            <span className="font-body font-medium">Discount</span>
            <span
              className="text-accent font-body font-semibold"
              data-testid="cart-discount"
              data-value={discount_total || 0}
            >
              -{" "}
              {convertToLocale({ amount: discount_total ?? 0, currency_code })}
            </span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span className="font-body font-medium">Shipping</span>
          <span data-testid="cart-shipping" data-value={shipping_subtotal || 0} className="text-white font-body font-semibold">
            {convertToLocale({ amount: shipping_subtotal ?? 0, currency_code })}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="flex gap-x-1 items-center font-body font-medium">Taxes</span>
          <span data-testid="cart-taxes" data-value={tax_total || 0} className="text-white font-body font-semibold">
            {convertToLocale({ amount: tax_total ?? 0, currency_code })}
          </span>
        </div>
        {!!gift_card_total && (
          <div className="flex items-center justify-between">
            <span className="font-body font-medium">Gift card</span>
            <span
              className="text-accent font-body font-semibold"
              data-testid="cart-gift-card-amount"
              data-value={gift_card_total || 0}
            >
              -{" "}
              {convertToLocale({ amount: gift_card_total ?? 0, currency_code })}
            </span>
          </div>
        )}
      </div>
      <div className="h-px w-full border-b-2 border-primary/40 my-6" />
      <div className="flex items-center justify-between bg-gradient-to-r from-primary/20 to-accent/20 border-2 border-primary/50 rounded-lg p-4 mb-4 shadow-md">
        <span className="font-headline text-lg text-white font-bold">Total</span>
        <span
          className="text-3xl font-bold text-primary font-headline"
          data-testid="cart-total"
          data-value={total || 0}
        >
          {convertToLocale({ amount: total ?? 0, currency_code })}
        </span>
      </div>
      <div className="h-px w-full border-b border-primary/30 mt-6" />
    </div>
  )
}

export default CartTotals
