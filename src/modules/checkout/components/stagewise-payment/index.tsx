"use client"

import { useState, useEffect } from "react"
import { Button, Text, Container } from "@medusajs/ui"
import { CreditCard } from "@medusajs/icons"

interface StagewisePaymentProps {
  cart: any
  onPaymentSuccess: () => void
  onPaymentError: (error: string) => void
}

const StagewisePayment = ({ cart, onPaymentSuccess, onPaymentError }: StagewisePaymentProps) => {
  const [isLoading, setIsLoading] = useState(false)
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null)

  // Stagewise configuration
  const stagewiseConfig = {
    merchantId: process.env.NEXT_PUBLIC_STAGEWISE_MERCHANT_ID,
    apiKey: process.env.NEXT_PUBLIC_STAGEWISE_API_KEY,
    environment: process.env.NODE_ENV === "production" ? "live" : "test",
    currency: cart?.currency_code || "GBP",
    amount: cart?.total || 0,
    orderId: cart?.id || "",
    customerEmail: cart?.email || "",
    customerName: `${cart?.billing_address?.first_name || ""} ${cart?.billing_address?.last_name || ""}`.trim(),
    customerAddress: {
      line1: cart?.billing_address?.address_1 || "",
      line2: cart?.billing_address?.address_2 || "",
      city: cart?.billing_address?.city || "",
      postal_code: cart?.billing_address?.postal_code || "",
      country: cart?.billing_address?.country_code || "GB"
    }
  }

  const initiateStagewisePayment = async () => {
    setIsLoading(true)
    
    try {
      // Create payment session with Stagewise
      const response = await fetch("/api/stagewise/create-payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cart: cart,
          stagewiseConfig: stagewiseConfig
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create payment session")
      }

      const data = await response.json()
      
      if (data.paymentUrl) {
        setPaymentUrl(data.paymentUrl)
        // Redirect to Stagewise payment page
        window.location.href = data.paymentUrl
      } else {
        throw new Error("No payment URL received")
      }
    } catch (error) {
      console.error("Stagewise payment error:", error)
      onPaymentError(error instanceof Error ? error.message : "Payment failed")
    } finally {
      setIsLoading(false)
    }
  }

  const handlePaymentComplete = () => {
    // This will be called when user returns from Stagewise
    const urlParams = new URLSearchParams(window.location.search)
    const status = urlParams.get("status")
    const transactionId = urlParams.get("transaction_id")

    if (status === "success" && transactionId) {
      onPaymentSuccess()
    } else {
      onPaymentError("Payment was not completed successfully")
    }
  }

  // Check for payment completion on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    if (urlParams.get("status")) {
      handlePaymentComplete()
    }
  }, [])

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 p-4 bg-background-card border border-primary/20 rounded-lg">
        <Container className="flex items-center h-8 w-8 p-1 bg-background-light border border-primary/20">
          <CreditCard className="text-primary" />
        </Container>
        <div>
          <Text className="text-white font-body font-semibold">Stagewise Payment</Text>
          <Text className="text-secondary text-sm">Secure payment processing for UK vape shops</Text>
        </div>
      </div>

      <div className="p-4 bg-background-light border border-primary/20 rounded-lg">
        <Text className="text-secondary text-sm mb-3">
          You will be redirected to Stagewise's secure payment page to complete your purchase.
        </Text>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <Text className="text-secondary">Order Total:</Text>
            <Text className="text-white font-semibold">
              {new Intl.NumberFormat("en-GB", {
                style: "currency",
                currency: cart?.currency_code || "GBP"
              }).format((cart?.total || 0) / 100)}
            </Text>
          </div>
          <div className="flex justify-between">
            <Text className="text-secondary">Payment Method:</Text>
            <Text className="text-white">Stagewise Secure Payment</Text>
          </div>
        </div>
      </div>

      <Button
        onClick={initiateStagewisePayment}
        disabled={isLoading}
        className="w-full vape-btn-primary"
        size="large"
      >
        {isLoading ? "Processing..." : "Pay with Stagewise"}
      </Button>

      <div className="text-center">
        <Text className="text-secondary text-xs">
          🔒 Your payment is secured by Stagewise's PCI DSS compliant platform
        </Text>
      </div>
    </div>
  )
}

export default StagewisePayment
