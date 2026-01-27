"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface CheckoutError {
  error_code: string
  message: string
  request_id: string
  details?: string
}

interface CheckoutErrorModalProps {
  error: CheckoutError | null
  onClose: () => void
}

export default function CheckoutErrorModal({ error, onClose }: CheckoutErrorModalProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (error) {
      setIsVisible(true)
      // Log full error to console for developer debugging
      console.error("[Checkout Error]", {
        code: error.error_code,
        message: error.message,
        request_id: error.request_id,
        details: error.details,
      })
    }
  }, [error])

  const handleClose = () => {
    setIsVisible(false)
    onClose()
  }

  if (!isVisible || !error) return null

  // Error code to user-friendly message mapping
  const errorMessages: Record<string, string> = {
    MISSING_ENV_VARS: "The store configuration is incomplete. Please contact support.",
    INVALID_JSON: "Invalid request format. Please try again.",
    INVALID_QUANTITY: "Invalid product quantity selected.",
    SHOPIFY_API_ERROR: "Unable to connect to the payment system. Please try again.",
    NETWORK_ERROR: "Network connection error. Please check your internet and try again.",
    REQUEST_TIMEOUT: "Request timed out. Please try again.",
    AUTH_ERROR: "Authentication failed. Please contact support.",
    CHECKOUT_FAILED: "Unable to process checkout. Please try again.",
  }

  const userMessage = errorMessages[error.error_code] || error.message

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full animate-in fade-in zoom-in-95">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        {/* Content */}
        <div className="p-6 pt-12">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Payment Failed</h2>

          <p className="text-gray-700 mb-4">{userMessage}</p>

          {/* Reference ID */}
          <div className="bg-gray-50 rounded-lg p-3 mb-6 border border-gray-200">
            <p className="text-xs text-gray-600 mb-1">Reference ID</p>
            <p className="font-mono text-sm text-gray-900 break-all">{error.request_id}</p>
            <p className="text-xs text-gray-500 mt-2">Save this ID if you contact support</p>
          </div>

          {/* Error Code (for debugging) */}
          <div className="mb-6 p-3 bg-orange-50 rounded-lg border border-orange-200">
            <p className="text-xs text-orange-600 font-semibold mb-1">Error Code</p>
            <p className="text-sm text-orange-700 font-mono">{error.error_code}</p>
          </div>

          {/* Developer Details (if available) */}
          {error.details && (
            <details className="mb-6">
              <summary className="text-xs text-gray-600 cursor-pointer hover:text-gray-900 font-semibold">
                Developer Details
              </summary>
              <pre className="mt-2 p-2 bg-gray-900 text-gray-100 rounded text-xs overflow-x-auto whitespace-pre-wrap break-words">
                {error.details}
              </pre>
            </details>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleClose}
              className="flex-1 bg-transparent"
            >
              Close
            </Button>
            <Button
              onClick={() => {
                // Copy reference ID to clipboard
                navigator.clipboard.writeText(error.request_id)
                alert("Reference ID copied to clipboard")
              }}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
            >
              Copy Reference ID
            </Button>
          </div>

          {/* Support Message */}
          <p className="text-xs text-gray-500 text-center mt-4">
            If the problem persists, contact support with your Reference ID
          </p>
        </div>
      </div>
    </div>
  )
}
