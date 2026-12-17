import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { loadContributions } from "./github";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.prestonsch.com";

const description =
  "Preston Schlagheck is Head of Product at Mano Wellness, an incoming finance data analyst intern at Anduril, and a Finance and Business Analytics student at USC.";

export async function generateMetadata(): Promise<Metadata> {
  // The total in the query gives the card a new URL whenever it changes, so
  // link previews pick up the latest calendar instead of a cached one.
  const data = await loadContributions();
  const image = {
    url: `/og?c=${data?.total.replace(/,/g, "") ?? "0"}`,
    width: 1200,
    height: 630,
    alt: "Preston Schlagheck, Finance + Business Analytics at the University of South Carolina",
  };
  return {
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
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title: "Preston Schlagheck",
    description,
    images: [image],
  },
  };
}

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
