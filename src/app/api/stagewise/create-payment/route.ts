import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { cart, stagewiseConfig } = body

    // Validate required fields
    if (!stagewiseConfig.merchantId || !stagewiseConfig.apiKey) {
      return NextResponse.json(
        { error: "Stagewise configuration is missing" },
        { status: 400 }
      )
    }

    if (!cart || !cart.total || cart.total <= 0) {
      return NextResponse.json(
        { error: "Invalid cart or amount" },
        { status: 400 }
      )
    }

    // Stagewise API configuration
    const stagewiseApiUrl = stagewiseConfig.environment === "live" 
      ? "https://api.stagewise.com" 
      : "https://api-test.stagewise.com"

    // Prepare payment data for Stagewise
    const paymentData = {
      merchant_id: stagewiseConfig.merchantId,
      amount: stagewiseConfig.amount, // Amount in pence
      currency: stagewiseConfig.currency,
      order_id: stagewiseConfig.orderId,
      customer_email: stagewiseConfig.customerEmail,
      customer_name: stagewiseConfig.customerName,
      customer_address: stagewiseConfig.customerAddress,
      return_url: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout?step=payment&status=success&transaction_id={transaction_id}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/checkout?step=payment&status=cancelled`,
      webhook_url: `${process.env.NEXT_PUBLIC_SITE_URL}/api/stagewise/webhook`,
      metadata: {
        cart_id: cart.id,
        customer_id: cart.customer_id,
        items_count: cart.items?.length || 0
      }
    }

    // Create payment session with Stagewise
    const response = await fetch(`${stagewiseApiUrl}/v1/payments/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${stagewiseConfig.apiKey}`,
        "X-Stagewise-Version": "2024-01-01"
      },
      body: JSON.stringify(paymentData)
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("Stagewise API error:", errorData)
      return NextResponse.json(
        { error: "Failed to create payment session with Stagewise" },
        { status: response.status }
      )
    }

    const stagewiseResponse = await response.json()

    // Return the payment URL to redirect the customer
    return NextResponse.json({
      success: true,
      paymentUrl: stagewiseResponse.payment_url,
      transactionId: stagewiseResponse.transaction_id,
      sessionId: stagewiseResponse.session_id
    })

  } catch (error) {
    console.error("Stagewise payment creation error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
