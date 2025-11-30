import React from "react"

import UnderlineLink from "@modules/common/components/interactive-link"

import AccountNav from "../components/account-nav"
import { HttpTypes } from "@medusajs/types"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout: React.FC<AccountLayoutProps> = ({
  customer,
  children,
}) => {
  return (
    <div
      className={`flex-1 bg-background ${customer ? "min-h-screen" : "h-screen overflow-hidden"}`}
      data-testid="account-page"
    >
      <div
        className={`content-container ${
          customer ? "h-full" : "h-full"
        } max-w-5xl mx-auto text-text flex flex-col py-10`}
      >
        {customer ? (
          <div className="grid grid-cols-1 gap-10 small:grid-cols-[260px_1fr]">
            <div className="h-full">
              <div className="bg-background-card/90 border border-primary/25 rounded-2xl px-6 py-6 shadow-lg shadow-black/40">
                <AccountNav customer={customer} />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="bg-background-card/80 border border-primary/20 rounded-2xl px-6 py-6 shadow-lg shadow-black/30">
                {children}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex justify-center items-center h-full py-12">
            <div className="w-full max-w-md">{children}</div>
          </div>
        )}
        {customer && (
          <div className="flex flex-col small:flex-row items-end justify-between border-t border-primary/20 mt-10 pt-8 gap-8 text-secondary">
            <div>
              <h3 className="text-xl-semi mb-2 text-primary">Got questions?</h3>
              <span className="txt-medium text-secondary">
                You can find frequently asked questions and answers on our
                customer service page.
              </span>
            </div>
            <div>
              <UnderlineLink
                href="/customer-service"
                className="text-primary hover:text-accent text-base-semi"
              >
                Customer Service
              </UnderlineLink>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AccountLayout
