import { type NextRequest, NextResponse } from "next/server"
import { createCheckout, generateRequestId } from "@/lib/shopify"

export async function POST(request: NextRequest) {
  const requestId = generateRequestId()
  const timestamp = new Date().toISOString()

  try {
    console.log(`[${timestamp}] [${requestId}] POST /api/shopify/checkout`)

    // Parse and validate request
    let body: unknown
    try {
      body = await request.json()
    } catch {
      console.error(`[${timestamp}] [${requestId}] Invalid JSON in request body`)
      return NextResponse.json(
        {
          success: false,
          error_code: "INVALID_REQUEST",
          message: "Invalid JSON in request body",
          request_id: requestId,
        },
        { status: 400 },
      )
    }

    const typedBody = body as Record<string, unknown>
    const quantity = typedBody.quantity

    // Validate quantity
    if (typeof quantity !== "number" || quantity < 1) {
      console.error(`[${timestamp}] [${requestId}] Invalid quantity:`, quantity)
      return NextResponse.json(
        {
          success: false,
          error_code: "INVALID_QUANTITY",
          message: `Invalid quantity: ${quantity}. Must be a positive number.`,
          request_id: requestId,
        },
        { status: 400 },
      )
    }

    console.log(`[${timestamp}] [${requestId}] Creating checkout with quantity:`, quantity)

    // Call Shopify
    const checkoutUrl = await createCheckout({
      quantity,
      requestId,
    })

    console.log(`[${timestamp}] [${requestId}] Checkout created successfully`)

    return NextResponse.json(
      {
        success: true,
        checkoutUrl,
        request_id: requestId,
      },
      { status: 200 },
    )
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    const errorStack = error instanceof Error ? error.stack : ""

    console.error(`[${timestamp}] [${requestId}] Checkout failed:`, {
      message: errorMessage,
      stack: errorStack.substring(0, 500),
    })

    // Determine error code
    let errorCode = "CHECKOUT_FAILED"
    if (errorMessage.includes("HTTP")) {
      errorCode = "SHOPIFY_API_ERROR"
    } else if (errorMessage.includes("Unauthorized") || errorMessage.includes("401")) {
      errorCode = "AUTH_ERROR"
    } else if (errorMessage.includes("network") || errorMessage.includes("fetch")) {
      errorCode = "NETWORK_ERROR"
    } else if (errorMessage.includes("timeout")) {
      errorCode = "REQUEST_TIMEOUT"
    } else if (errorMessage.includes("Cart error")) {
      errorCode = "CART_ERROR"
    } else if (errorMessage.includes("Shopify error")) {
      errorCode = "SHOPIFY_ERROR"
    }

    return NextResponse.json(
      {
        success: false,
        error_code: errorCode,
        message: errorMessage,
        request_id: requestId,
      },
      { status: 500 },
    )
  }
}
