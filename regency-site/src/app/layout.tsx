import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { siteConfig } from "../../config/siteConfig";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import LocalBusinessSchema from "@/components/schema/LocalBusinessSchema";
import WebsiteSchema from "@/components/schema/WebsiteSchema";
import PreconnectResources from "@/components/performance/PreconnectResources";
import DeferredThirdParties from "@/components/performance/DeferredThirdParties";
import { Analytics as VercelAnalytics } from "@vercel/analytics/next";
import { SpeedInsights as VercelSpeedInsights } from "@vercel/speed-insights/next";
import Script from 'next/script';

// Luxury typography: Inter for body, Playfair Display for headings
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.seo.title,
    template: `%s | ${siteConfig.agent.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.seo.keywords,
  authors: [{ name: siteConfig.agent.name }],
  creator: siteConfig.agent.name,
  publisher: siteConfig.agent.brokerage,
  metadataBase: new URL("https://www.macdonaldhighlandshomes.com"),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icons/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icons/icon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.macdonaldhighlandshomes.com",
    title: siteConfig.seo.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "https://www.macdonaldhighlandshomes.com/photos/community/optimized/view-lifestyle-00024-full-1280.jpg",
        width: 1200,
        height: 630,
        alt: "MacDonald Highlands luxury homes with panoramic Las Vegas Strip and mountain views in Henderson, Nevada",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.description,
    images: [
      {
        url: "https://www.macdonaldhighlandshomes.com/photos/community/optimized/view-lifestyle-00024-full-1280.jpg",
        alt: "MacDonald Highlands luxury homes with panoramic Las Vegas Strip and mountain views in Henderson, Nevada",
        width: 1200,
        height: 630,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1e293b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className={`${inter.className} antialiased`}>
        {/* DNS hints only — no early preconnect to third parties */}
        <PreconnectResources />
        {/* Entity graph: RealEstateAgent + Person + WebSite for SEO/GEO/AEO */}
        <LocalBusinessSchema />
        <WebsiteSchema />
        {/* GA / Ads / Calendly after interaction — protects mobile TTI */}
        <DeferredThirdParties />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <VercelAnalytics />
        <VercelSpeedInsights />
        <Script
          id="fub-widget-tracker"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function() {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"), (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i; e.parentNode.insertBefore(t,e);}) (window,"https://widgetbe.com/agent",document,"widgetTracker"); window.widgetTracker("create", "WT-XQHVYQWW"); window.widgetTracker("send", "pageview");`,
          }}
        />
      </body>
    </html>
  );
}
