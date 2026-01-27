import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Offline",
  description: "You are currently offline",
}

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-orange-50 via-pink-50 to-yellow-50 px-4">
      <div className="text-center">
        <div className="mb-8">
          <div className="mx-auto mb-4 h-24 w-24 rounded-full bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400 p-1">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-white">
              <svg className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 2.829a4.978 4.978 0 01-1.414-2.83m-1.414 5.658a9 9 0 01-2.167-9.238m7.824 2.167a1 1 0 111.414 1.414m-1.414-1.414L3 3m8.293 8.293l1.414 1.414"
                />
              </svg>
            </div>
          </div>
          <h1 className="mb-2 text-4xl font-bold text-gray-900">You're Offline</h1>
          <p className="mb-8 text-lg text-gray-600">
            It looks like you've lost your internet connection. Some features may not be available.
          </p>
        </div>
        <div className="space-y-4">
          <Button asChild className="bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400">
            <Link href="/">Try Again</Link>
          </Button>
          <p className="text-sm text-gray-500">Check your connection and refresh the page to continue browsing.</p>
        </div>
      </div>
    </div>
  )
}
