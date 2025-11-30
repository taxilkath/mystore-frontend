import { retrieveCart } from "@lib/data/cart"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const cart = await retrieveCart()
    
    if (!cart) {
      return NextResponse.json({ items: [] })
    }

    return NextResponse.json(cart)
  } catch (error) {
    return NextResponse.json({ items: [] }, { status: 200 })
  }
}


