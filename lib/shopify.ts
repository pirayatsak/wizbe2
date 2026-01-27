const SHOPIFY_STOREFRONT_API = `https://${process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN}/api/2024-01/graphql.json`

export async function createCheckout(quantity: number) {
  const response = await fetch(SHOPIFY_STOREFRONT_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN || "",
    },
    body: JSON.stringify({
      query: `
        mutation checkoutCreate($input: CheckoutCreateInput!) {
          checkoutCreate(input: $input) {
            checkout {
              id
              webUrl
            }
            checkoutUserErrors {
              code
              field
              message
            }
          }
        }
      `,
      variables: {
        input: {
          lineItems: [
            {
              variantId: "gid://shopify/ProductVariant/49803176272155",
              quantity: quantity,
            },
          ],
        },
      },
    }),
  })

  const data = await response.json()
  console.log("[v0] Shopify response:", data)

  if (data.errors) {
    throw new Error(data.errors[0].message)
  }

  if (data.data.checkoutCreate.checkoutUserErrors.length > 0) {
    throw new Error(data.data.checkoutCreate.checkoutUserErrors[0].message)
  }

  return data.data.checkoutCreate.checkout.webUrl
}
