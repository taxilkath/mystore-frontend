"use client"

import { Button, Heading } from "@medusajs/ui"
import { ShieldCheckIcon, TruckIcon, LockClosedIcon } from "@heroicons/react/24/outline"
import { useState, useEffect } from "react"

import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import DiscountCode from "@modules/checkout/components/discount-code"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { convertToLocale } from "@lib/util/money"

type SummaryProps = {
  cart: HttpTypes.StoreCart & {
    promotions: HttpTypes.StorePromotion[]
  }
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart }: SummaryProps) => {
  const step = getCheckoutStep(cart)
  const [formattedDate, setFormattedDate] = useState<string>("")
  
  // Calculate savings
  const originalTotal = (cart.subtotal || 0) + (cart.shipping_total || 0) + (cart.tax_total || 0)
  const currentTotal = cart.total || 0
  const savings = originalTotal - currentTotal
  
  // Calculate free shipping threshold
  const FREE_SHIPPING_THRESHOLD = 2000 // £20 in pence
  const amountNeeded = Math.max(0, FREE_SHIPPING_THRESHOLD - (cart.subtotal || 0))
  
  // Estimate delivery date (3-5 business days) - client-side only to avoid hydration issues
  useEffect(() => {
    const deliveryDate = new Date()
    deliveryDate.setDate(deliveryDate.getDate() + 5)
    const formatted = deliveryDate.toLocaleDateString('en-GB', { 
      weekday: 'short', 
      day: 'numeric', 
      month: 'short' 
    })
    setFormattedDate(formatted)
  }, [])

  return (
    <div className="flex flex-col gap-y-6">
      <Heading level="h2" className="text-[2rem] leading-[2.75rem] text-primary font-headline mb-2">
        Summary
      </Heading>
      
      {/* Trust Badges */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="flex flex-col items-center text-center p-3 bg-background-light/50 rounded-lg border border-primary/20">
          <LockClosedIcon className="w-5 h-5 text-primary mb-1" />
          <span className="text-xs text-secondary-100 font-body font-medium">Secure Payment</span>
        </div>
        <div className="flex flex-col items-center text-center p-3 bg-background-light/50 rounded-lg border border-primary/20">
          <TruckIcon className="w-5 h-5 text-primary mb-1" />
          <span className="text-xs text-secondary-100 font-body font-medium">Free UK Delivery</span>
        </div>
        <div className="flex flex-col items-center text-center p-3 bg-background-light/50 rounded-lg border border-primary/20">
          <ShieldCheckIcon className="w-5 h-5 text-primary mb-1" />
          <span className="text-xs text-secondary-100 font-body font-medium">Money Back</span>
        </div>
      </div>

      {/* Delivery Estimate */}
      <div className="bg-background-light/30 border border-primary/30 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-1">
          <TruckIcon className="w-4 h-4 text-accent" />
          <span className="text-sm font-bold text-white font-body">Estimated Delivery</span>
        </div>
        <p className="text-sm text-secondary-100 font-body font-medium">
          Expected by {formattedDate || "calculating..."}
        </p>
      </div>

      {/* Free Shipping Progress */}
      {amountNeeded > 0 ? (
        <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 rounded-lg p-4">
          <p className="text-sm font-bold text-green-400 mb-3 font-body">
            🎉 Spend {convertToLocale({ amount: amountNeeded, currency_code: cart.currency_code })} more to unlock FREE shipping!
          </p>
          <div className="w-full bg-background-light rounded-full h-3 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-green-500 to-emerald-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, ((cart.subtotal || 0) / FREE_SHIPPING_THRESHOLD) * 100)}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 rounded-lg p-4">
          <p className="text-sm font-bold text-green-400 font-body">
            ✅ You've unlocked FREE shipping!
          </p>
        </div>
      )}

      <DiscountCode cart={cart} />
      <Divider className="border-primary/20" />
      <CartTotals totals={cart} />
      
      {/* Savings Display */}
      {savings > 0 && (
        <div className="bg-accent/20 border border-accent/50 rounded-lg p-4 text-center">
          <p className="text-sm text-white font-body font-medium mb-1">🎉 You saved</p>
          <p className="text-xl font-bold text-accent font-headline">
            {convertToLocale({ amount: savings, currency_code: cart.currency_code })}
          </p>
        </div>
      )}

      <LocalizedClientLink
        href={"/checkout?step=" + step}
        data-testid="checkout-button"
      >
        <Button className="w-full h-14 bg-gradient-to-r from-accent to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
          Go to checkout
        </Button>
      </LocalizedClientLink>

      {/* Trust & Security Strip */}
      <div className="mt-4 pt-4 border-t border-primary/30">
        <div className="flex flex-col gap-3 text-center">
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                <span className="text-green-400 text-xs">✔️</span>
              </div>
              <span className="text-xs text-secondary-100 font-body font-medium">Secure Payments</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                <span className="text-green-400 text-xs">✔️</span>
              </div>
              <span className="text-xs text-secondary-100 font-body font-medium">Money-Back Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                <span className="text-green-400 text-xs">✔️</span>
              </div>
              <span className="text-xs text-secondary-100 font-body font-medium">Free Fast Shipping</span>
            </div>
          </div>
          <p className="text-xs text-secondary-200 font-body font-medium">
            Free returns within 30 days
          </p>
        </div>
      </div>
    </div>
  )
}

export default Summary
