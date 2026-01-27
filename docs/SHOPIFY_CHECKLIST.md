# Shopify Integration - Deployment Checklist

## Step-by-Step Setup

### 1. Shopify Admin Configuration ✓

- [ ] Go to Shopify Admin → Settings → Apps and integrations
- [ ] Click "Develop apps"
- [ ] Create a new app (or use existing)
- [ ] Click "Configuration" tab
- [ ] Find "Storefront API access scopes"
- [ ] Expand and ensure you have necessary scopes for cart operations
- [ ] Go to "API Credentials" tab
- [ ] Copy **Storefront API** → **Private access token** (starts with `shpat_`)
- [ ] Note your store domain from Settings → General (e.g., `8p1neu-np.myshopify.com`)

### 2. Environment Variables in Vercel ✓

Go to: **Vercel Dashboard → Your Project → Settings → Environment Variables**

Add these three variables:

```
Key: SHOPIFY_STORE_DOMAIN
Value: 8p1neu-np.myshopify.com
Scope: Production, Preview, Development
```

```
Key: SHOPIFY_STOREFRONT_PRIVATE_TOKEN
Value: shpat_XXXXXXXXXXXX... (your private token)
Scope: Production, Preview, Development
```

```
Key: SHOPIFY_API_VERSION
Value: 2026-01
Scope: Production, Preview, Development
```

**IMPORTANT:** After adding environment variables, you MUST redeploy!

### 3. Redeploy to Vercel ✓

Option A: **Using Vercel Dashboard**
- Dashboard → Your Project → Deployments
- Click the "Redeploy" button on the latest deployment

Option B: **Using Git**
- Push a small change to trigger redeploy
- Or use Vercel CLI: `vercel env pull && vercel deploy --prod`

### 4. Test Checkout Flow ✓

1. Open your site in browser
2. Navigate to `/shop` page
3. Select a bundle
4. Click "Buy Now"
5. **Expected:** Redirected to `checkout.shopify.com`
6. **If error:** Check error modal for Reference ID

### 5. Verify in Vercel Logs ✓

1. Go to Vercel Dashboard → Your Project → Deployments
2. Click on latest deployment
3. View Function Logs
4. Look for your checkout request with Reference ID
5. Verify success: `Checkout created successfully`

### 6. Complete Test Purchase (Optional) ✓

1. Continue through Shopify checkout
2. Use test card: `4242 4242 4242 4242`
3. Any expiry/CVV (future date, any 3 digits)
4. Complete purchase
5. Check Shopify Orders in Admin

---

## Troubleshooting

### Issue: Still Getting 401 Error

**Cause 1: Wrong Token Type**
- ❌ Using public token (no prefix or different prefix)
- ✅ Must use PRIVATE token (starts with `shpat_`)

**Cause 2: Token Not Set in Vercel**
- ❌ Set in .env.local but not in Vercel Settings
- ✅ Must be in Vercel Environment Variables
- ✅ Must redeploy after setting

**Cause 3: API Version Mismatch**
- ❌ Endpoint using different version than token scopes support
- ✅ Use 2026-01 or latest stable

**Fix:**
1. Double-check token starts with `shpat_`
2. Verify all 3 env vars are in Vercel Settings
3. Click "Redeploy" in Vercel
4. Wait 2-3 minutes for deployment
5. Clear browser cache (Ctrl+Shift+Del)
6. Try checkout again

### Issue: "No checkout URL returned"

**Possible Causes:**
- Product variant ID doesn't exist
- GraphQL query returned errors
- Shopify API version incompatibility

**Fix:**
1. Check variant ID: `gid://shopify/ProductVariant/49803176272155`
2. Verify in Shopify Admin → Products
3. If wrong, update in `lib/shopify.ts` line ~125
4. Check Vercel logs for GraphQL errors
5. Redeploy

### Issue: "Unauthorized" (HTTP 401)

See "401 Error" section above.

### Issue: Blank Error Modal

**Cause:** Frontend not getting response from API

**Fix:**
1. Open browser DevTools (F12)
2. Go to Network tab
3. Click "Buy Now"
4. Look for `/api/shopify/checkout` request
5. Check response status (should be 200 for success, 500 for error)
6. If request doesn't exist: check backend logs
7. If 200 but error shows: check response JSON

---

## Production Readiness Checklist

- [ ] Environment variables set in Vercel
- [ ] Redeploy completed successfully
- [ ] Checkout redirects to Shopify (not getting 401)
- [ ] Test purchase completed successfully
- [ ] Error modal shows helpful messages
- [ ] Vercel logs are clean (no unhandled errors)
- [ ] Reference IDs work for debugging
- [ ] Mobile checkout works
- [ ] Payment processing works end-to-end

---

## Files Modified

```
✅ lib/shopify.ts                    - Shopify API client (uses private token)
✅ app/api/shopify/checkout/route.ts - Checkout API endpoint
✅ components/ProductPurchase.tsx    - Frontend checkout handler
✅ components/CheckoutErrorModal.tsx - Error display (already built)
✅ docs/SHOPIFY_SETUP.md             - Setup documentation
✅ docs/SHOPIFY_CHECKLIST.md         - This file
```

---

## Support References

- **Shopify Storefront API Docs:** https://shopify.dev/api/storefront
- **Private Storefront Tokens:** https://shopify.dev/api/admin-rest/2024-01/resources/privateapp
- **GraphQL Mutations:** https://shopify.dev/api/storefront/2024-01/mutations/cartcreate
- **Vercel Environment Variables:** https://vercel.com/docs/environment-variables

---

## Next Steps

1. ✅ Complete setup checklist above
2. ✅ Test checkout with Reference ID tracing
3. ✅ Monitor Vercel logs for 24 hours
4. ✅ Set up Shopify webhook notifications (optional)
5. ✅ Enable analytics tracking (optional)

**You're ready to go! 🚀**
