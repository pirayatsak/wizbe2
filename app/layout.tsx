import type React from "react"
import type { Metadata, Viewport } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import MobileNavigation from "@/components/MobileNavigation"
import ScrollToTop from "@/components/ScrollToTop"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
  preload: true,
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E879F9" },
    { media: "(prefers-color-scheme: dark)", color: "#E879F9" },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL("https://wizbe.com"),
  title: {
    default: "Wizbe - Genius Strips | Ultra-Thin Nootropic Strips for Focus & Cognitive Performance",
    template: "%s | Wizbe Genius Strips",
  },
  description:
    "Experience enhanced mental clarity and sustained focus with Genius Strips - ultra-thin nootropic oral strips that dissolve instantly. Fast-acting sublingual delivery with natural ingredients including Zynamite® and L-theanine. Clinically proven, caffeine-free cognitive enhancement.",
  keywords: [
    "nootropic strips",
    "cognitive enhancement",
    "focus supplements",
    "brain performance",
    "sublingual strips",
    "mental clarity",
    "genius strips",
    "wizbe",
    "natural nootropics",
    "L-theanine",
    "Zynamite",
    "caffeine free",
    "oral strips",
    "memory enhancement",
    "concentration",
    "brain health",
    "cognitive function",
    "mental performance",
    "study aid",
    "productivity supplement",
  ],
  authors: [{ name: "Wizbe", url: "https://wizbe.com" }],
  creator: "Wizbe",
  publisher: "Wizbe",
  applicationName: "Wizbe Genius Strips",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["tr_TR"],
    url: "https://wizbe.com",
    siteName: "Wizbe Genius Strips",
    title: "Wizbe - Genius Strips | Focus in Seconds",
    description:
      "Ultra-thin nootropic strips for enhanced mental clarity and sustained focus. Fast-acting sublingual delivery with natural ingredients. Clinically proven results.",
    images: [
      {
        url: "/images/wizbee-3d-box-hero.png",
        width: 1200,
        height: 630,
        alt: "Wizbe Genius Strips - Cognitive Performance Supplement",
        type: "image/png",
      },
      {
        url: "/images/wizbee-product-hero.png",
        width: 800,
        height: 600,
        alt: "Wizbe Genius Strips Product",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@wizbe",
    creator: "@wizbe",
    title: "Wizbe - Genius Strips | Focus in Seconds",
    description:
      "Ultra-thin nootropic strips for enhanced mental clarity and sustained focus. Clinically proven, caffeine-free.",
    images: ["/images/wizbee-3d-box-hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      {
        rel: "mask-icon",
        url: "/safari-pinned-tab.svg",
        color: "#E879F9",
      },
    ],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Wizbe",
    startupImage: [
      {
        url: "/apple-touch-icon.png",
        media: "(device-width: 320px) and (device-height: 568px) and (-webkit-device-pixel-ratio: 2)",
      },
    ],
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    other: {
      "msvalidate.01": "your-bing-verification-code",
    },
  },
  alternates: {
    canonical: "https://wizbe.com",
    languages: {
      "en-US": "https://wizbe.com",
      "tr-TR": "https://wizbe.com/tr",
    },
  },
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "application-name": "Wizbe",
    "msapplication-TileColor": "#E879F9",
    "msapplication-config": "/browserconfig.xml",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://wizbe.com/#organization",
        name: "Wizbe",
        url: "https://wizbe.com",
        logo: {
          "@type": "ImageObject",
          url: "https://wizbe.com/images/wizbee-logo.png",
          width: 512,
          height: 512,
        },
        sameAs: ["https://www.instagram.com/wizbe", "https://www.facebook.com/wizbe", "https://twitter.com/wizbe"],
      },
      {
        "@type": "WebSite",
        "@id": "https://wizbe.com/#website",
        url: "https://wizbe.com",
        name: "Wizbe Genius Strips",
        description: "Ultra-thin nootropic strips for enhanced focus and cognitive performance",
        publisher: {
          "@id": "https://wizbe.com/#organization",
        },
        potentialAction: {
          "@type": "SearchAction",
          target: "https://wizbe.com/search?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Product",
        name: "Genius Strips",
        description: "Ultra-thin nootropic oral strips for enhanced mental clarity and focus",
        brand: {
          "@type": "Brand",
          name: "Wizbe",
        },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "USD",
          lowPrice: "19.99",
          highPrice: "19.99",
          availability: "https://schema.org/InStock",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          reviewCount: "156",
        },
      },
    ],
  }

  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <link rel="canonical" href="https://wizbe.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      </head>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <ScrollToTop />
          {children}
          <MobileNavigation />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
