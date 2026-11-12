import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.prestonsch.com";

const description =
  "Preston Schlagheck is Head of Product at Mano Wellness, CTO at Garnet Fund, and a Finance and Business Analytics student at USC.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Preston Schlagheck",
  description,
  authors: [{ name: "Preston Schlagheck" }],
  creator: "Preston Schlagheck",
  openGraph: {
    title: "Preston Schlagheck",
    description,
    type: "website",
    url: siteUrl,
    siteName: "Preston Schlagheck",
    // Card image comes from app/opengraph-image.tsx; setting it here would override that.
  },
  twitter: {
    card: "summary_large_image",
    title: "Preston Schlagheck",
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f2f1ea",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} antialiased`}>{children}</body>
    </html>
  );
}
