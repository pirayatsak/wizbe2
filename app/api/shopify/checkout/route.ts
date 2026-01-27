import { NextResponse } from "next/server"
import { shopifyFetch } from "@/lib/shopify"

const CART_CREATE = `
  mutation cartCreate($lines: [CartLineInput!]!) {
    cartCreate(input: { lines: $lines }) {
      cart {
        id
        checkoutUrl
      }
      userErrors {
        field
        message
      }
    }
  }
`

export async function POST(req: Request) {
  try {
    const { variantId, quantity = 1 } = await req.json()

    if (!variantId || typeof quantity !== "number" || quantity < 1) {
      return NextResponse.json(
        {
          success: false,
          error_code: "INVALID_REQUEST",
          message: "Missing or invalid variantId/quantity",
        },
        { status: 400 },
      )
    }

    const { data, requestId } = await shopifyFetch<{
      cartCreate: {
        cart: { checkoutUrl: string } | null
        userErrors: Array<{ field: string; message: string }>
      }
    }>(CART_CREATE, {
      lines: [{ merchandiseId: variantId, quantity }],
    })

    if (data.cartCreate.userErrors.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error_code: "CART_ERROR",
          message: data.cartCreate.userErrors[0].message,
          request_id: requestId,
        },
        { status: 400 },
      )
    }

    return NextResponse.json({
      success: true,
      checkoutUrl: data.cartCreate.cart?.checkoutUrl,
      request_id: requestId,
    })
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    console.error("CHECKOUT_ERROR", errorMessage)

    return NextResponse.json(
      {
        success: false,
        error_code: "SHOPIFY_API_ERROR",
        message: errorMessage,
      },
      { status: 500 },
    )
  }
}
