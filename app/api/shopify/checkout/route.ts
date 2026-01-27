import { type NextRequest, NextResponse } from "next/server"
import { createCheckout } from "@/lib/shopify"

// Generate unique request ID for tracking
function generateRequestId(): string {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

// Log with structured format
function logRequest(requestId: string, message: string, data?: unknown) {
  const timestamp = new Date().toISOString()
  console.log(`[${timestamp}] [${requestId}] ${message}`, data || "")
}

function logError(requestId: string, message: string, error?: unknown) {
  const timestamp = new Date().toISOString()
  console.error(`[${timestamp}] [${requestId}] ERROR: ${message}`, error || "")
}

export async function POST(request: NextRequest) {
  const requestId = generateRequestId()

  try {
    logRequest(requestId, "Checkout request received")

    // Check environment variables (without exposing values)
    const hasStoreDomain = !!process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
    const hasToken = !!process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN

    logRequest(requestId, "Environment check", {
      hasStoreDomain,
      hasToken,
    })

    if (!hasStoreDomain || !hasToken) {
      const missingVars = []
      if (!hasStoreDomain) missingVars.push("NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN")
      if (!hasToken) missingVars.push("SHOPIFY_STOREFRONT_ACCESS_TOKEN")

      logError(requestId, "Missing environment variables", missingVars)

      return NextResponse.json(
        {
          success: false,
          error_code: "MISSING_ENV_VARS",
          message: `Missing Shopify configuration: ${missingVars.join(", ")}`,
          request_id: requestId,
        },
        { status: 500 },
      )
    }

    // Parse request body
    let body: unknown
    try {
      body = await request.json()
      logRequest(requestId, "Request body parsed", body)
    } catch (parseError) {
      logError(requestId, "Failed to parse JSON body", parseError)
      return NextResponse.json(
        {
          success: false,
          error_code: "INVALID_JSON",
          message: "Request body is not valid JSON",
          request_id: requestId,
        },
        { status: 400 },
      )
    }

    // Validate quantity
    const typedBody = body as Record<string, unknown>
    const quantity = typedBody.quantity

    logRequest(requestId, "Validating quantity", { quantity, type: typeof quantity })

    if (typeof quantity !== "number" || quantity < 1) {
      logError(requestId, "Invalid quantity", { received: quantity, expected: "positive number" })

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

    logRequest(requestId, "Quantity validation passed", { quantity })

    // Create checkout
    logRequest(requestId, "Calling createCheckout", { quantity })

    const checkoutUrl = await createCheckout(quantity, requestId)

    logRequest(requestId, "Checkout created successfully", { checkoutUrl: checkoutUrl.substring(0, 50) + "..." })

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

    logError(requestId, "Checkout creation failed", {
      message: errorMessage,
      stack: errorStack,
    })

    // Determine error code based on message
    let errorCode = "CHECKOUT_FAILED"
    if (errorMessage.includes("HTTP")) {
      errorCode = "SHOPIFY_API_ERROR"
    } else if (errorMessage.includes("fetch")) {
      errorCode = "NETWORK_ERROR"
    } else if (errorMessage.includes("timeout")) {
      errorCode = "REQUEST_TIMEOUT"
    } else if (errorMessage.includes("Unauthorized")) {
      errorCode = "AUTH_ERROR"
    }

    return NextResponse.json(
      {
        success: false,
        error_code: errorCode,
        message: errorMessage,
        request_id: requestId,
        // In development, include more details
        ...(process.env.NODE_ENV === "development" && { details: errorStack }),
      },
      { status: 500 },
    )
  }
}
