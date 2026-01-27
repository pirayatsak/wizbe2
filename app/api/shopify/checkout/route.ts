console.log("ENV_CHECK", {
  domain: process.env.SHOPIFY_STORE_DOMAIN,
  hasDomain: !!process.env.SHOPIFY_STORE_DOMAIN,
  hasToken: !!process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN,
  version: process.env.SHOPIFY_API_VERSION,
})


import { NextResponse } from "next/server"
import { shopifyFetch } from "@/lib/shopify"

const DEFAULT_VARIANT_ID = "gid://shopify/ProductVariant/45479803650201"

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

function isValidVariantGid(value: unknown) {
  return typeof value === "string" && value.startsWith("gid://shopify/ProductVariant/")
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null)

    const variantIdRaw = body?.variantId
    const quantity = body?.quantity ?? 1

    // ✅ variantId gelmezse default kullan
    const variantId = isValidVariantGid(variantIdRaw) ? variantIdRaw : DEFAULT_VARIANT_ID

    if (typeof quantity !== "number" || quantity < 1) {
      return NextResponse.json(
        {
          success: false,
          error_code: "INVALID_REQUEST",
          message: "Invalid quantity. quantity must be a number >= 1",
        },
        { status: 400 },
      )
    }

    const { data, requestId } = await shopifyFetch<{
      cartCreate: {
        cart: { id: string; checkoutUrl: string | null } | null
        userErrors: Array<{ field: string[] | null; message: string }>
      }
    }>(CART_CREATE, {
      lines: [{ merchandiseId: variantId, quantity }],
    })

    const userError = data.cartCreate.userErrors?.[0]
    if (userError) {
      return NextResponse.json(
        {
          success: false,
          error_code: "CART_ERROR",
          message: userError.message,
          request_id: requestId,
        },
        { status: 400 },
      )
    }

    const checkoutUrl = data.cartCreate.cart?.checkoutUrl
    if (!checkoutUrl) {
      return NextResponse.json(
        {
          success: false,
          error_code: "MISSING_CHECKOUT_URL",
          message: "Cart created but checkoutUrl is missing.",
          request_id: requestId,
        },
        { status: 502 },
      )
    }

    return NextResponse.json({
      success: true,
      checkoutUrl,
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
