import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const helveticaNowDisplay = localFont({
  src: [
    {
      path: "./fonts/helvetica-now-display/HelveticaNowDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/helvetica-now-display/HelveticaNowDisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-helvetica-now-display",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prestonschlagheck.com";

const description =
  "Preston Schlagheck — Head of Product at Mano Wellness, CTO at Garnet Fund, and a Finance and Business Analytics student at the University of South Carolina.";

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
    images: [{ url: "/heroopengraph.png", width: 1200, height: 630, alt: "Preston Schlagheck" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Preston Schlagheck",
    description,
    images: ["/heroopengraph.png"],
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
      <body className={`${helveticaNowDisplay.variable} antialiased`}>{children}</body>
    </html>
  );
}
