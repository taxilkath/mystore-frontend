import { Container } from "@medusajs/ui"

import ChevronDown from "@modules/common/icons/chevron-down"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OverviewProps = {
  customer: HttpTypes.StoreCustomer | null
  orders: HttpTypes.StoreOrder[] | null
}

const Overview = ({ customer, orders }: OverviewProps) => {
  return (
    <div data-testid="overview-page-wrapper">
      <div className="hidden small:block">
        <div className="flex flex-col gap-2 mb-6">
          <span
            className="text-xl-semi text-text"
            data-testid="welcome-message"
            data-value={customer?.first_name}
          >
            Hello {customer?.first_name}
          </span>
          <span className="text-small-regular text-secondary flex items-center gap-1">
            Signed in as{" "}
            <span
              className="font-semibold text-text"
              data-testid="customer-email"
              data-value={customer?.email}
            >
              {customer?.email}
            </span>
          </span>
        </div>
        <div className="flex flex-col py-6 border-t border-secondary/40">
          <div className="flex flex-col gap-y-6 h-full col-span-1 row-span-2 flex-1">
            <div className="flex flex-wrap items-start gap-10 mb-4">
              <div className="flex flex-col gap-y-3">
                <h3 className="text-large-semi text-text">Profile</h3>
                <div className="flex items-end gap-x-2 text-secondary-100">
                  <span
                    className="text-3xl-semi leading-none text-text"
                    data-testid="customer-profile-completion"
                    data-value={getProfileCompletion(customer)}
                  >
                    {getProfileCompletion(customer)}%
                  </span>
                  <span className="uppercase text-base-regular tracking-wide">
                    Completed
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-y-3">
                <h3 className="text-large-semi text-text">Addresses</h3>
                <div className="flex items-end gap-x-2 text-secondary-100">
                  <span
                    className="text-3xl-semi leading-none text-text"
                    data-testid="addresses-count"
                    data-value={customer?.addresses?.length || 0}
                  >
                    {customer?.addresses?.length || 0}
                  </span>
                  <span className="uppercase text-base-regular tracking-wide">
                    Saved
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-y-4">
              <div className="flex items-center gap-x-2">
                <h3 className="text-large-semi text-text">Recent orders</h3>
              </div>
              <ul
                className="flex flex-col gap-y-3"
                data-testid="orders-wrapper"
              >
                {orders && orders.length > 0 ? (
                  orders.slice(0, 5).map((order) => {
                    return (
                      <li
                        key={order.id}
                        data-testid="order-wrapper"
                        data-value={order.id}
                      >
                        <LocalizedClientLink
                          href={`/account/orders/details/${order.id}`}
                        >
                          <Container className="bg-background-card/90 border border-primary/20 flex justify-between items-center p-4 rounded-xl shadow-md shadow-black/40 hover:border-primary/40 transition-colors">
                            <div className="grid grid-cols-3 grid-rows-2 text-small-regular gap-x-4 flex-1 text-secondary-100">
                              <span className="font-semibold text-text">
                                Date placed
                              </span>
                              <span className="font-semibold text-text">
                                Order number
                              </span>
                              <span className="font-semibold text-text">
                                Total amount
                              </span>
                              <span data-testid="order-created-date">
                                {new Date(order.created_at).toDateString()}
                              </span>
                              <span
                                data-testid="order-id"
                                data-value={order.display_id}
                              >
                                #{order.display_id}
                              </span>
                              <span className="font-semibold" data-testid="order-amount">
                                {convertToLocale({
                                  amount: order.total,
                                  currency_code: order.currency_code,
                                })}
                              </span>
                            </div>
                            <button
                              className="ml-4 flex items-center justify-between text-secondary hover:text-text transition-colors"
                              data-testid="open-order-button"
                            >
                              <span className="sr-only">
                                Go to order #{order.display_id}
                              </span>
                              <ChevronDown className="-rotate-90" />
                            </button>
                          </Container>
                        </LocalizedClientLink>
                      </li>
                    )
                  })
                ) : (
                  <span
                    className="text-small-regular text-secondary"
                    data-testid="no-orders-message"
                  >
                    No recent orders
                  </span>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const getProfileCompletion = (customer: HttpTypes.StoreCustomer | null) => {
  let count = 0

  if (!customer) {
    return 0
  }

  if (customer.email) {
    count++
  }

  if (customer.first_name && customer.last_name) {
    count++
  }

  if (customer.phone) {
    count++
  }

  const billingAddress = customer.addresses?.find(
    (addr) => addr.is_default_billing
  )

  if (billingAddress) {
    count++
  }

  return (count / 4) * 100
}

export default Overview
