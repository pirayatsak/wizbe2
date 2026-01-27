const SHOPIFY_STORE_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN
const SHOPIFY_STOREFRONT_TOKEN = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN

if (!SHOPIFY_STORE_DOMAIN || !SHOPIFY_STOREFRONT_TOKEN) {
  throw new Error("Missing Shopify environment variables")
}

const SHOPIFY_STOREFRONT_API = `https://${SHOPIFY_STORE_DOMAIN}/api/2024-01/graphql.json`

export async function createCheckout(quantity: number) {
  try {
    console.log("[v0] Creating checkout with quantity:", quantity)
    console.log("[v0] API URL:", SHOPIFY_STOREFRONT_API)

    const response = await fetch(SHOPIFY_STOREFRONT_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({
        query: `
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
        `,
        variables: {
          input: {
            lines: [
              {
                merchandiseId: "gid://shopify/ProductVariant/49803176272155",
                quantity: quantity,
              },
            ],
          },
        },
      }),
    })

    const data = await response.json()
    console.log("[v0] Shopify response:", JSON.stringify(data, null, 2))

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    if (data.errors) {
      console.error("[v0] GraphQL errors:", data.errors)
      throw new Error(data.errors[0].message)
    }

    if (data.data?.cartCreate?.userErrors && data.data.cartCreate.userErrors.length > 0) {
      console.error("[v0] Cart creation errors:", data.data.cartCreate.userErrors)
      throw new Error(data.data.cartCreate.userErrors[0].message)
    }

    const checkoutUrl = data.data?.cartCreate?.cart?.checkoutUrl
    if (!checkoutUrl) {
      throw new Error("No checkout URL returned from Shopify")
    }

    return checkoutUrl
  } catch (error) {
    console.error("[v0] Checkout creation failed:", error)
    throw error
  }
}
