"use client"

import { Badge, Heading, Input, Label, Text } from "@medusajs/ui"
import React from "react";

import { applyPromotions } from "@lib/data/cart"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import Trash from "@modules/common/icons/trash"
import ErrorMessage from "../error-message"
import { SubmitButton } from "../submit-button"

type DiscountCodeProps = {
  cart: HttpTypes.StoreCart & {
    promotions: HttpTypes.StorePromotion[]
  }
}

const DiscountCode: React.FC<DiscountCodeProps> = ({ cart }) => {
  const [isOpen, setIsOpen] = React.useState(false)
  const [errorMessage, setErrorMessage] = React.useState("")

  const { promotions = [] } = cart
  const removePromotionCode = async (code: string) => {
    const validPromotions = promotions.filter(
      (promotion) => promotion.code !== code
    )

    await applyPromotions(
      validPromotions.filter((p) => p.code === undefined).map((p) => p.code!)
    )
  }

  const addPromotionCode = async (formData: FormData) => {
    setErrorMessage("")

    const code = formData.get("code")
    if (!code) {
      return
    }
    const input = document.getElementById("promotion-input") as HTMLInputElement
    const codes = promotions
      .filter((p) => p.code === undefined)
      .map((p) => p.code!)
    codes.push(code.toString())

    try {
      await applyPromotions(codes)
    } catch (e: any) {
      setErrorMessage(e.message)
    }

    if (input) {
      input.value = ""
    }
  }

  return (
    <div className="w-full bg-background-light border border-primary/20 rounded-lg p-6 flex flex-col">
      <div className="txt-medium">
        <form action={(a) => addPromotionCode(a)} className="w-full mb-6">
          <Label className="flex gap-x-1 mb-4 items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="txt-medium text-accent hover:text-accent-400 transition-colors font-body"
              data-testid="add-discount-button"
            >
              Add Promotion Code(s)
            </button>

            {/* <Tooltip content="You can add multiple promotion codes">
              <InformationCircleSolid color="var(--fg-muted)" />
            </Tooltip> */}
          </Label>

          {isOpen && (
            <>
              <div className="flex w-full gap-x-3">
                <Input
                  className="flex-1 h-12 bg-background border-primary/30 text-white placeholder:text-secondary/50 focus:border-primary text-base px-4"
                  id="promotion-input"
                  name="code"
                  type="text"
                  placeholder="Enter promotion code"
                  autoFocus={false}
                  data-testid="discount-input"
                />
                <SubmitButton
                  variant="secondary"
                  data-testid="discount-apply-button"
                  className="bg-primary text-background hover:bg-primary/80 h-12 px-6 min-w-[100px]"
                >
                  Apply
                </SubmitButton>
              </div>

              <ErrorMessage
                error={errorMessage}
                data-testid="discount-error-message"
              />
            </>
          )}
        </form>

        {promotions.length > 0 && (
          <div className="w-full flex items-center">
            <div className="flex flex-col w-full">
              <Heading className="txt-medium mb-3 text-white font-body">
                Promotion(s) applied:
              </Heading>

              {promotions.map((promotion) => {
                const discountValue = promotion.application_method?.value !== undefined &&
                  promotion.application_method.currency_code !== undefined
                  ? promotion.application_method.type === "percentage"
                    ? `${promotion.application_method.value}%`
                    : convertToLocale({
                        amount: promotion.application_method.value,
                        currency_code: promotion.application_method.currency_code,
                      })
                  : null

                return (
                  <div
                    key={promotion.id}
                    className="flex items-center justify-between w-full max-w-full mb-3 p-3 bg-background-card/50 border border-primary/20 rounded-lg"
                    data-testid="discount-row"
                  >
                    <div className="flex flex-col gap-1 flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Badge
                          color={promotion.is_automatic ? "green" : "grey"}
                          size="small"
                          className="text-white"
                        >
                          {promotion.code}
                        </Badge>
                        {promotion.is_automatic && (
                          <span className="text-xs text-secondary">(Auto-applied)</span>
                        )}
                      </div>
                      {discountValue && (
                        <Text className="text-accent font-semibold txt-small-plus" data-testid="discount-value">
                          Discount: {discountValue}
                        </Text>
                      )}
                    </div>
                    {!promotion.is_automatic && (
                      <button
                        className="flex items-center ml-2 p-2 hover:bg-background-light rounded transition-colors"
                        onClick={() => {
                          if (!promotion.code) {
                            return
                          }

                          removePromotionCode(promotion.code)
                        }}
                        data-testid="remove-discount-button"
                        aria-label="Remove discount code"
                      >
                        <Trash size={16} className="text-secondary hover:text-accent transition-colors" />
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DiscountCode
