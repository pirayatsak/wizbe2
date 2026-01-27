## Shopify Checkout Debugging Guide

### Overview
This system provides comprehensive error tracking and logging for the Shopify checkout process. Every checkout attempt generates a unique request ID for tracing through logs.

### Frontend Error Display

**When a checkout fails, users see:**
1. A modal dialog with the error message in user-friendly language
2. A unique **Reference ID** that can be copied for support
3. Error code (e.g., `SHOPIFY_API_ERROR`, `NETWORK_ERROR`)
4. Developer details section (if running in development mode)

**Example error states:**
- `MISSING_ENV_VARS` - Shopify environment variables not configured
- `INVALID_QUANTITY` - Invalid bundle selection
- `SHOPIFY_API_ERROR` - Shopify API returned an error
- `NETWORK_ERROR` - Network connectivity issue
- `AUTH_ERROR` - Shopify authentication failed
- `CHECKOUT_FAILED` - Generic checkout error

### Backend Logging Structure

Each request is tracked with this format:
```
[2024-01-27T10:30:45.123Z] [req_1704797445123_abc12def9] Message here
```

**Log Levels:**
- `console.log()` - Request flow tracking
- `console.error()` - Error conditions

### Debugging Steps

1. **Check Browser Console (F12)**
   - Open DevTools → Console tab
   - Look for logs starting with `[Checkout Error]` or `[v0]`
   - Note the Reference ID from error modal

2. **Check Vercel Logs**
   - Go to Vercel Dashboard → Your Project → Logs
   - Search for the Reference ID (e.g., `req_1704797445123_abc12def9`)
   - Look for both request and error logs with timestamps

3. **Common Errors & Solutions**

   **MISSING_ENV_VARS**
   - Check Vercel Project Settings → Environment Variables
   - Verify both variables exist:
     - `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` 
     - `SHOPIFY_STOREFRONT_ACCESS_TOKEN`
   - Redeploy after updating

   **SHOPIFY_API_ERROR**
   - Check Shopify Admin → Apps & Integrations → Development
   - Verify Storefront API is active
   - Verify access token is correct
   - Check token has required scopes (cart, checkout)
   - Try refreshing the token

   **NETWORK_ERROR**
   - Check internet connectivity
   - Check firewall/CORS settings
   - Try again after a few seconds
   - Check if Shopify is down (shopify.com status)

   **AUTH_ERROR**
   - Verify token is not expired
   - Generate new Storefront API token
   - Redeploy with new token

### Log Navigation

All logs include:
- **Timestamp** - Exact time of event (ISO 8601 format)
- **Request ID** - Unique identifier (matches error modal)
- **Message** - Human readable action
- **Data** - Relevant context (sanitized for secrets)

### Key Tracked Events

1. **Request Received** - Initial checkout API call
   ```
   Checkout request received
   ```

2. **Environment Check** - Verifies required variables
   ```
   Environment check { hasStoreDomain: true, hasToken: true }
   ```

3. **Request Body** - Validates and logs quantity
   ```
   Validating quantity { quantity: 2, type: "number" }
   ```

4. **Shopify API Call** - GraphQL mutation sent
   ```
   Sending GraphQL request to Shopify
   ```

5. **Response** - API response received and parsed
   ```
   Shopify API response received { status: 200 }
   ```

6. **Success** - Checkout URL obtained
   ```
   Checkout URL obtained successfully
   ```

7. **Error** - Exception with details
   ```
   ERROR: Checkout creation failed
   ```

### For Support Tickets

When reporting an issue, include:
1. **Reference ID** - From error modal or logs
2. **Timestamp** - When the error occurred
3. **Error Code** - From error modal (e.g., `SHOPIFY_API_ERROR`)
4. **Full Error Message** - Complete message from modal
5. **Steps to Reproduce** - Exact actions that caused error
6. **Shopify Store Domain** - Your store URL

### Development Mode Details

In `NODE_ENV === "development"`, error responses include `details` field with stack traces. This helps with debugging but is hidden in production for security.

### Performance Monitoring

Check logs for:
- Time between request and Shopify response
- Number of retry attempts
- Network latency indicators

### Future Improvements

Consider implementing:
- Database logging for persistent error history
- Slack/email alerts for critical errors
- Error rate tracking and alerts
- User session tracking
- A/B testing checkout flow variants
