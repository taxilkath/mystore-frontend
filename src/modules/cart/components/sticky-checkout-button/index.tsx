"use client"

import { useState, useEffect } from "react"
import { Button } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { convertToLocale } from "@lib/util/money"

type StickyCheckoutButtonProps = {
  cart: HttpTypes.StoreCart | null
  step: string
}

const StickyCheckoutButton = ({ cart, step }: StickyCheckoutButtonProps) => {
  const [showStickyButton, setShowStickyButton] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyButton(window.scrollY > 200)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!showStickyButton || !cart) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background-card border-t-2 border-primary/30 shadow-2xl small:hidden">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-secondary font-body">Total</span>
            <span className="text-xl font-bold text-primary font-headline">
              {convertToLocale({ amount: cart.total || 0, currency_code: cart.currency_code })}
            </span>
          </div>
          <LocalizedClientLink
            href={"/checkout?step=" + step}
            className="flex-1"
          >
            <Button className="w-full h-14 bg-gradient-to-r from-accent to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300">
              Proceed to Checkout
            </Button>
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}

export default StickyCheckoutButton

