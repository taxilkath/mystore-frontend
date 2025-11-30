import ItemsTemplate from "./items"
import Summary from "./summary"
import EmptyCartMessage from "../components/empty-cart-message"
import SignInPrompt from "../components/sign-in-prompt"
import Divider from "@modules/common/components/divider"
import StickyCheckoutButton from "../components/sticky-checkout-button"
import MobileSummary from "../components/mobile-summary"
import ContinueShoppingButton from "../components/continue-shopping-button"
import CartRecommendations from "../components/cart-recommendations"
import { HttpTypes } from "@medusajs/types"

const CartTemplate = ({
  cart,
  customer,
  countryCode,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
  countryCode: string
}) => {
  const getCheckoutStep = (cart: HttpTypes.StoreCart | null) => {
    if (!cart) return "address"
    if (!cart?.shipping_address?.address_1 || !cart.email) {
      return "address"
    } else if (cart?.shipping_methods?.length === 0) {
      return "delivery"
    } else {
      return "payment"
    }
  }

  const step = getCheckoutStep(cart)

  return (
    <div className="pt-24 pb-32 bg-background min-h-[calc(100vh-200px)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="cart-container">
        {cart?.items?.length ? (
          <>
            <div className="grid grid-cols-1 small:grid-cols-[1fr_400px] gap-x-6 lg:gap-x-8">
              <div className="flex flex-col bg-background-card border border-primary/20 rounded-xl p-4 sm:p-6 lg:p-8 gap-y-8 shadow-lg">
                {!customer && (
                  <>
                    <SignInPrompt />
                    <Divider className="border-primary/20" />
                  </>
                )}
                
                {/* Continue Shopping Button Above */}
                <ContinueShoppingButton variant="above" />
                
                <ItemsTemplate cart={cart} />
                
                {/* Product Recommendations - Moved here under items */}
                {cart && cart.region && (
                  <CartRecommendations cart={cart} countryCode={countryCode} />
                )}
                
                {/* Continue Shopping Button Below */}
                <ContinueShoppingButton variant="below" />
              </div>
              
              {/* Desktop Summary */}
              <div className="hidden small:block relative">
                <div className="flex flex-col gap-y-8 sticky top-12">
                  {cart && cart.region && (
                    <div className="bg-background-card border border-primary/20 rounded-xl p-8 shadow-lg">
                      <Summary cart={cart as any} />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile Summary - Collapsible */}
            {cart && cart.region && <MobileSummary cart={cart as any} />}

            {/* Sticky Checkout Button */}
            <StickyCheckoutButton cart={cart} step={step} />
          </>
        ) : (
          <div>
            <EmptyCartMessage />
          </div>
        )}
      </div>
    </div>
  )
}

export default CartTemplate
