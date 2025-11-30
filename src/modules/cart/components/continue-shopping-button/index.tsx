"use client"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ArrowLeftIcon } from "@heroicons/react/24/outline"

type ContinueShoppingButtonProps = {
  variant?: "above" | "below"
}

const ContinueShoppingButton = ({ variant = "below" }: ContinueShoppingButtonProps) => {
  return (
    <div className={variant === "above" ? "mb-6" : "mt-6"}>
      <LocalizedClientLink
        href="/store"
        className="inline-flex items-center gap-2 px-6 py-3 bg-background-light border-2 border-primary/40 hover:border-primary text-primary font-semibold font-body rounded-lg transition-all duration-300 hover:bg-primary/10 group shadow-sm hover:shadow-md"
      >
        <ArrowLeftIcon className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Continue Shopping
      </LocalizedClientLink>
    </div>
  )
}

export default ContinueShoppingButton

