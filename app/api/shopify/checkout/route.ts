import { type NextRequest, NextResponse } from "next/server"
import { createCheckout } from "@/lib/shopify"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { quantity } = body

    if (!quantity || quantity < 1) {
      return NextResponse.json({ error: "Invalid quantity" }, { status: 400 })
    }

    console.log("[v0] API Route - Creating checkout for quantity:", quantity)

    const checkoutUrl = await createCheckout(quantity)

    console.log("[v0] API Route - Checkout URL created:", checkoutUrl)

    return NextResponse.json({ checkoutUrl }, { status: 200 })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    console.error("[v0] API Route - Checkout error:", errorMessage, error)
    return NextResponse.json(
      {
        error: errorMessage,
        details: "Failed to create checkout. Please check the browser console for more details.",
      },
      { status: 500 },
    )
  }
}
