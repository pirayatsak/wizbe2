import { type NextRequest, NextResponse } from "next/server"

// Environment validation
const SHOPIFY_STORE_DOMAIN = process.env.SHOPIFY_STORE_DOMAIN
const SHOPIFY_STOREFRONT_PRIVATE_TOKEN = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN
const SHOPIFY_API_VERSION = process.env.SHOPIFY_API_VERSION || "2026-01"

if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_STOREFRONT_PRIVATE_TOKEN) {
  console.error("[Shopify] Missing required environment variables:")
  if (!SHOPIFY_STORE_DOMAIN) console.error("  - SHOPIFY_STORE_DOMAIN")
  if (!SHOPIFY_STOREFRONT_PRIVATE_TOKEN) console.error("  - SHOPIFY_STOREFRONT_PRIVATE_TOKEN")
}

const SHOPIFY_GRAPHQL_ENDPOINT = `https://${SHOPIFY_STORE_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`

/**
 * Utility: Generate unique request ID for tracking
 */
export function generateRequestId(): string {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Main Shopify Storefront API call helper
 * - Uses private server-side token (shpat_*)
 * - Handles authentication, errors, and logging
 * - Returns structured response with error tracking
 */
export async function shopifyFetch({
  query,
  variables,
  requestId,
}: {
  query: string
  variables?: Record<string, unknown>
  requestId: string
}): Promise<{
  data?: unknown
  errors?: Array<{ message: string; extensions?: Record<string, unknown> }>
  error?: string
  requestId: string
}> {
  const timestamp = new Date().toISOString()

  try {
    console.log(`[${timestamp}] [${requestId}] Shopify API call`, {
      endpoint: SHOPIFY_GRAPHQL_ENDPOINT,
      hasToken: !!SHOPIFY_STOREFRONT_PRIVATE_TOKEN,
    })

    if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_STOREFRONT_PRIVATE_TOKEN) {
      throw new Error(
        "Shopify environment variables not configured. Please set SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_PRIVATE_TOKEN",
      )
    }

    const response = await fetch(SHOPIFY_GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Shopify-Storefront-Private-Token": SHOPIFY_STOREFRONT_PRIVATE_TOKEN,
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    })

    const data = (await response.json()) as {
      data?: unknown
      errors?: Array<{ message: string; extensions?: Record<string, unknown> }>
    }

    console.log(`[${timestamp}] [${requestId}] Shopify API response`, {
      status: response.status,
      ok: response.ok,
      hasErrors: !!data.errors,
    })

    if (!response.ok) {
      const errorMsg = data.errors?.[0]?.message || response.statusText || "Unknown error"
      console.error(`[${timestamp}] [${requestId}] Shopify API HTTP Error`, {
        status: response.status,
        statusText: response.statusText,
        error: errorMsg,
      })

      return {
        error: `HTTP ${response.status}: ${errorMsg}`,
        requestId,
      }
    }

    if (data.errors && data.errors.length > 0) {
      const errorMsg = data.errors[0].message
      console.error(`[${timestamp}] [${requestId}] Shopify GraphQL Error`, {
        errors: data.errors,
      })

      return {
        errors: data.errors,
        requestId,
      }
    }

    return {
      data: data.data,
      requestId,
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error(`[${timestamp}] [${requestId}] Shopify Fetch Exception`, {
      message: errorMessage,
      stack: error instanceof Error ? error.stack?.substring(0, 200) : undefined,
    })

    return {
      error: errorMessage,
      requestId,
    }
  }
}

/**
 * GraphQL mutation: Create a cart with items
 */
export const CART_CREATE_MUTATION = `
  mutation cartCreate($input: CartInput!) {
    cartCreate(input: $input) {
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

/**
 * Create a checkout cart with product lines
 */
export async function createCheckout({
  quantity,
  requestId,
  variantId = "gid://shopify/ProductVariant/49803176272155",
}: {
  quantity: number
  requestId: string
  variantId?: string
}): Promise<string> {
  const timestamp = new Date().toISOString()

  console.log(`[${timestamp}] [${requestId}] Creating checkout`, {
    quantity,
    variantId,
  })

  const result = await shopifyFetch({
    query: CART_CREATE_MUTATION,
    variables: {
      input: {
        lines: [
          {
            merchandiseId: variantId,
            quantity,
          },
        ],
      },
    },
    requestId,
  })

  // Handle fetch/network errors
  if (result.error) {
    console.error(`[${timestamp}] [${requestId}] Fetch failed`, {
      error: result.error,
    })
    throw new Error(result.error)
  }

  // Handle GraphQL errors
  if (result.errors) {
    const errorMsg = result.errors[0]?.message || "Unknown GraphQL error"
    console.error(`[${timestamp}] [${requestId}] GraphQL errors`, {
      errors: result.errors,
    })
    throw new Error(`Shopify error: ${errorMsg}`)
  }

  // Type-safe data extraction
  const typedData = result.data as {
    cartCreate?: {
      cart?: {
        checkoutUrl?: string
      }
      userErrors?: Array<{ field: string; message: string }>
    }
  }

  // Check for cart creation user errors
  if (typedData.cartCreate?.userErrors && typedData.cartCreate.userErrors.length > 0) {
    const userError = typedData.cartCreate.userErrors[0]
    console.error(`[${timestamp}] [${requestId}] Cart creation user error`, {
      field: userError.field,
      message: userError.message,
    })
    throw new Error(`Cart error: ${userError.message}`)
  }

  // Extract and validate checkout URL
  const checkoutUrl = typedData.cartCreate?.cart?.checkoutUrl

  if (!checkoutUrl) {
    console.error(`[${timestamp}] [${requestId}] No checkout URL in response`, {
      response: JSON.stringify(result.data).substring(0, 200),
    })
    throw new Error("No checkout URL returned from Shopify")
  }

  console.log(`[${timestamp}] [${requestId}] Checkout created successfully`, {
    checkoutUrlPreview: checkoutUrl.substring(0, 50) + "...",
  })

  return checkoutUrl
}
