"use client"

import { useState } from "react"
import Summary from "@modules/cart/templates/summary"
import { HttpTypes } from "@medusajs/types"

type MobileSummaryProps = {
  cart: HttpTypes.StoreCart & {
    promotions: HttpTypes.StorePromotion[]
  }
}

const MobileSummary = ({ cart }: MobileSummaryProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="small:hidden mt-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-background-card border border-primary/20 rounded-lg p-4 flex items-center justify-between touch-manipulation"
      >
        <span className="text-primary font-headline font-semibold">
          Order Summary {cart?.total && `(${cart.currency_code?.toUpperCase()} ${(cart.total / 100).toFixed(2)})`}
        </span>
        <span className="text-primary text-xl">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && (
        <div className="bg-background-card border border-primary/10 rounded-lg p-6 mt-4">
          <Summary cart={cart} />
        </div>
      )}
    </div>
  )
}

export default MobileSummary

