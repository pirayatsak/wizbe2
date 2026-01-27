const SHOPIFY_STORE_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
const SHOPIFY_STOREFRONT_TOKEN = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN

if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_STOREFRONT_TOKEN) {
  throw new Error("Missing Shopify environment variables")
}

const SHOPIFY_STOREFRONT_API = `https://${SHOPIFY_STORE_DOMAIN}/api/2024-01/graphql.json`

function log(requestId: string, message: string, data?: unknown) {
  const timestamp = new Date().toISOString()
  console.log(`[${timestamp}] [${requestId}] ${message}`, data || "")
}

function logError(requestId: string, message: string, error?: unknown) {
  const timestamp = new Date().toISOString()
  console.error(`[${timestamp}] [${requestId}] ERROR: ${message}`, error || "")
}

export async function createCheckout(quantity: number, requestId: string): Promise<string> {
  try {
    log(requestId, "Starting checkout creation", { quantity })
    log(requestId, "Shopify API endpoint", { domain: SHOPIFY_STORE_DOMAIN })

    const query = `
      mutation createCart($input: CartInput!) {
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

    const variables = {
      input: {
        lines: [
          {
            merchandiseId: "gid://shopify/ProductVariant/49803176272155",
            quantity: quantity,
          },
        ],
      },
    }

    log(requestId, "Sending GraphQL request to Shopify", {
      query: query.substring(0, 100) + "...",
      merchandiseId: variables.input.lines[0].merchandiseId,
      quantity,
    })

    const response = await fetch(SHOPIFY_STOREFRONT_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    })

    log(requestId, "Shopify API response received", { status: response.status })

    const data = await response.json()
    log(requestId, "Response parsed successfully", {
      hasErrors: !!data.errors,
      hasCartCreate: !!data.data?.cartCreate,
    })

    // Check for network/HTTP errors
    if (!response.ok) {
      const errorDetail = JSON.stringify(data).substring(0, 200)
      logError(requestId, `HTTP ${response.status}: ${response.statusText}`, {
        data: errorDetail,
      })
      throw new Error(
        `HTTP ${response.status}: ${response.statusText} - ${data.errors?.[0]?.message || "Unknown error"}`,
      )
    }

    // Check for GraphQL errors
    if (data.errors && data.errors.length > 0) {
      const graphQLError = data.errors[0].message
      logError(requestId, "GraphQL error from Shopify", { error: graphQLError })
      throw new Error(`GraphQL Error: ${graphQLError}`)
    }

    // Check for cart creation errors
    if (data.data?.cartCreate?.userErrors && data.data.cartCreate.userErrors.length > 0) {
      const userError = data.data.cartCreate.userErrors[0]
      logError(requestId, "Cart creation user error", {
        field: userError.field,
        message: userError.message,
      })
      throw new Error(`Cart Error (${userError.field}): ${userError.message}`)
    }

    // Extract checkout URL
    const checkoutUrl = data.data?.cartCreate?.cart?.checkoutUrl

    if (!checkoutUrl) {
      logError(requestId, "No checkout URL in response", {
        response: JSON.stringify(data).substring(0, 300),
      })
      throw new Error(
        "No checkout URL returned from Shopify. Response: " + JSON.stringify(data).substring(0, 100),
      )
    }

    log(requestId, "Checkout URL obtained successfully", {
      urlPreview: checkoutUrl.substring(0, 50) + "...",
    })

    return checkoutUrl
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    const errorStack = error instanceof Error ? error.stack : ""

    logError(requestId, "Checkout creation exception", {
      message: errorMessage,
      stack: errorStack.substring(0, 200),
    })

    throw error
  }
}
