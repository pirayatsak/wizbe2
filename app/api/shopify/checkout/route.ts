import { type NextRequest, NextResponse } from "next/server"
import { createCheckout } from "@/lib/shopify"

export async function POST(request: NextRequest) {
  try {
    const { quantity } = await request.json()

    console.log("[v0] Creating checkout for quantity:", quantity)

    const checkoutUrl = await createCheckout(quantity)

    return NextResponse.json({ checkoutUrl })
  } catch (error) {
    console.error("[v0] Checkout error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : "Checkout failed" }, { status: 500 })
  }
}
