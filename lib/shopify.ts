const domain = process.env.SHOPIFY_STORE_DOMAIN
const token = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN
const version = process.env.SHOPIFY_API_VERSION || "2026-01"

export async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<{ data: T; requestId: string }> {
  const requestId = `req_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`

  if (!domain || !token) {
    console.error("SHOPIFY_CONFIG_ERROR", { requestId, hasDomain: !!domain, hasToken: !!token })
    throw new Error("Missing Shopify configuration (SHOPIFY_STORE_DOMAIN or SHOPIFY_STOREFRONT_PRIVATE_TOKEN)")
  }

  const res = await fetch(`https://${domain}/api/${version}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Shopify-Storefront-Private-Token": token,
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  })

  const text = await res.text()

  if (!res.ok) {
    console.error("SHOPIFY_HTTP_ERROR", { requestId, status: res.status, body: text })
    throw new Error(`HTTP ${res.status} [${requestId}] ${text}`)
  }

  const json = JSON.parse(text) as { data?: T; errors?: Array<{ message: string }> }

  if (json.errors) {
    console.error("SHOPIFY_GRAPHQL_ERROR", { requestId, errors: json.errors })
    throw new Error(`GraphQL error [${requestId}]: ${json.errors[0]?.message}`)
  }

  return { data: json.data as T, requestId }
}
