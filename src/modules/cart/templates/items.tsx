import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { Heading, Table } from "@medusajs/ui"

import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsTemplateProps = {
  cart?: HttpTypes.StoreCart
}

const ItemsTemplate = ({ cart }: ItemsTemplateProps) => {
  const items = cart?.items
  return (
    <div>
      <div className="pb-6 flex items-center">
        <Heading className="text-[2rem] leading-[2.75rem] text-primary font-headline font-bold">Cart</Heading>
      </div>
      <div className="overflow-x-auto">
        <Table>
          <Table.Header className="border-t-0">
            <Table.Row className="py-4 bg-background-light/50 border-b-2 border-primary/40">
              <Table.HeaderCell className="!pl-6 text-primary pb-4 font-body font-bold text-base w-24">Image</Table.HeaderCell>
              <Table.HeaderCell className="text-primary pb-4 font-body font-bold text-base">Item</Table.HeaderCell>
              <Table.HeaderCell className="text-primary pb-4 font-body font-bold text-base w-40">Quantity</Table.HeaderCell>
              <Table.HeaderCell className="hidden small:table-cell text-primary pb-4 font-body font-bold text-base w-32 text-right">
                Price
              </Table.HeaderCell>
              <Table.HeaderCell className="!pr-6 text-right text-primary pb-4 font-body font-bold text-base w-32">
                Total
              </Table.HeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {items
              ? items
                  .sort((a, b) => {
                    return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
                  })
                  .map((item) => {
                    return (
                      <Item
                        key={item.id}
                        item={item}
                        currencyCode={cart?.currency_code}
                      />
                    )
                  })
              : repeat(5).map((i) => {
                  return <SkeletonLineItem key={i} />
                })}
          </Table.Body>
        </Table>
      </div>
    </div>
  )
}

export default ItemsTemplate
