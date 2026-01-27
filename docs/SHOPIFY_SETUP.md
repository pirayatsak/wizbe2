# Shopify Storefront API Integration - Setup Guide

## Overview
This integration uses Shopify's Storefront API with **private server-side token** authentication for secure checkout processing. All API calls happen server-side in Vercel serverless functions.

## Required Environment Variables

Add these to your **Vercel Project Settings → Environment Variables**:

```
SHOPIFY_STORE_DOMAIN=8p1neu-np.myshopify.com
SHOPIFY_STOREFRONT_PRIVATE_TOKEN=shpat_YOUR_PRIVATE_TOKEN_HERE
SHOPIFY_API_VERSION=2026-01
```

### Getting Your Credentials

1. **SHOPIFY_STORE_DOMAIN**
   - Go to Shopify Admin → Settings → General
   - Copy your store domain (e.g., `yourstore.myshopify.com`)

2. **SHOPIFY_STOREFRONT_PRIVATE_TOKEN**
   - Go to Shopify Admin → Settings → Apps and integrations → Develop apps
   - Create a new app (if you don't have one)
   - Go to Configuration tab
   - Scroll to "Admin API access scopes"
   - **Important**: Use the **Private** Storefront token (starts with `shpat_`)
   - DO NOT use the public token - it will cause 401 errors!
   - Copy the private token value

3. **SHOPIFY_API_VERSION**
   - Use `2026-01` (or latest stable version)
   - Must match the API version in `/lib/shopify.ts`

## Architecture

### File Structure
```
├── lib/shopify.ts                          # Core Shopify API helper
├── app/api/shopify/checkout/route.ts       # Checkout API endpoint
├── components/ProductPurchase.tsx          # Frontend component
└── components/CheckoutErrorModal.tsx       # Error display modal
```

### Data Flow

```
User clicks "Buy Now"
    ↓
ProductPurchase.tsx calls /api/shopify/checkout
    ↓
API Route validates request
    ↓
Calls createCheckout() from lib/shopify.ts
    ↓
Uses shopifyFetch() to call Shopify Storefront API (PRIVATE TOKEN)
    ↓
Shopify returns checkout URL
    ↓
Frontend redirects user to checkout.shopify.com
    ↓
User completes payment
```

## Implementation Details

### 1. Server-Side Shopify Client (`lib/shopify.ts`)

**`shopifyFetch()` function:**
- Centralized GraphQL call handler
- Uses private token in `Shopify-Storefront-Private-Token` header
- Returns structured response with error tracking
- Logs all requests and responses with request IDs

**`createCheckout()` function:**
- Creates a cart with product lines
- Extracts checkout URL from response
- Handles user errors and GraphQL errors
- Throws descriptive errors for frontend handling

### 2. API Route (`app/api/shopify/checkout/route.ts`)

**POST /api/shopify/checkout**
- Validates quantity parameter
- Calls `createCheckout()` server-side
- Returns checkout URL or error details
- Generates unique request ID for tracing

**Request:**
```json
{
  "quantity": 3
}
```

**Success Response:**
```json
{
  "success": true,
  "checkoutUrl": "https://checkout.shopify.com/c/...",
  "request_id": "req_1769516735444_0rlfagiik"
}
```

**Error Response:**
```json
{
  "success": false,
  "error_code": "AUTH_ERROR",
  "message": "HTTP 401: Unauthorized",
  "request_id": "req_1769516735444_0rlfagiik"
}
```

### 3. Frontend Component (`ProductPurchase.tsx`)

**Checkout Handler:**
```typescript
const handleCheckout = async () => {
  const response = await fetch("/api/shopify/checkout", {
    method: "POST",
    body: JSON.stringify({ quantity: bundle.quantity }),
  })
  
  const data = await response.json()
  
  if (data.success) {
    window.location.href = data.checkoutUrl
  } else {
    // Show error modal
    setCheckoutError(data)
  }
}
```

## Debugging

### Common Issues

**401 Unauthorized**
- ✅ Using `Shopify-Storefront-Private-Token` header (not `X-Shopify-Storefront-Access-Token`)
- ✅ Token starts with `shpat_` (private token, not public)
- ✅ Token is in `SHOPIFY_STOREFRONT_PRIVATE_TOKEN` env var (not `SHOPIFY_STOREFRONT_ACCESS_TOKEN`)
- ✅ Token is set in Vercel (redeploy after setting env vars!)

**Checkout URL not returned**
- Check Shopify API endpoint: `https://{domain}/api/2026-01/graphql.json`
- Verify product variant ID exists in Shopify
- Check for GraphQL errors in logs

**CORS/Network errors**
- Verify all calls happen SERVER-SIDE (in `/api/...` routes)
- No Shopify API calls should be in browser-side code

### Viewing Logs

1. **Vercel Logs:** Dashboard → Your Project → Deployments → View Logs
2. **Browser Console:** F12 → Console tab
3. **Request ID:** Use to correlate server and browser logs

### Example Log Output

```
[2026-01-27T12:25:35.883Z] [req_1769516735444_0rlfagiik] POST /api/shopify/checkout
[2026-01-27T12:25:35.884Z] [req_1769516735444_0rlfagiik] Creating checkout with quantity: 3
[2026-01-27T12:25:35.890Z] [req_1769516735444_0rlfagiik] Shopify API response status: 200
[2026-01-27T12:25:35.891Z] [req_1769516735444_0rlfagiik] Checkout created successfully
```

## Testing

### Local Testing
```bash
# Set env vars in .env.local
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_PRIVATE_TOKEN=shpat_xxx...
SHOPIFY_API_VERSION=2026-01

# Run dev server
npm run dev

# Test checkout
curl -X POST http://localhost:3000/api/shopify/checkout \
  -H "Content-Type: application/json" \
  -d '{"quantity": 1}'
```

### Production Testing
1. Deploy to Vercel
2. Set environment variables in Vercel Settings
3. Redeploy or restart
4. Test checkout from shop page
5. Check Vercel logs for request ID

## After Deploying

1. **Set Environment Variables** in Vercel Project Settings
2. **Redeploy** (or use Vercel's "Redeploy" button)
3. **Test** checkout flow - you should be redirected to checkout.shopify.com
4. **Monitor** Vercel logs for any errors
5. **Reference ID** can be used to debug issues

## Support

If checkout still fails:
1. Copy the **Reference ID** from error modal
2. Check **Vercel Logs** with that request ID
3. Verify **environment variables** are set and correct
4. Confirm **product variant ID** exists in Shopify
5. Ensure **private token** (shpat_) is being used, not public token
