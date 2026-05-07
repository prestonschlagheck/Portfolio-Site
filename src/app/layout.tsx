import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://prestonschlagheck.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Preston Schlagheck — AI Systems Engineer",
  description: "Preston Schlagheck. Co-founder of Diffuse, a multi-model LLM pipeline. Building AI strategy and automation for defense-adjacent and enterprise environments. USC '28.",
  keywords: [
    "Preston Schlagheck",
    "AI engineer",
    "LLM pipelines",
    "prompt engineering",
    "AI automation",
    "n8n",
    "agent architecture",
    "founder",
    "Diffuse",
    "defense tech",
    "applied AI",
    "USC",
    "Darla Moore School of Business",
  ],
  authors: [{ name: "Preston Schlagheck" }],
  creator: "Preston Schlagheck",
  publisher: "Preston Schlagheck",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: '/fav.png',
    apple: '/profile-new.png',
  },
  openGraph: {
    title: "Preston Schlagheck | Finance and Business Analytics Portfolio",
    description: "Finance and Business Analytics student at USC specializing in web development, AI automation, and fintech solutions. Explore my projects including healthcare education platforms and investment technology.",
    type: "website",
    siteName: "Preston Schlagheck Portfolio",
    url: "https://prestonschlagheck.com",
    images: [
      {
        url: '/heroopengraph.png',
        width: 1200,
        height: 630,
        alt: 'Preston Schlagheck — AI Systems Engineer',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Preston Schlagheck | Finance and Business Analytics Portfolio",
    description: "Finance and Business Analytics student at USC specializing in web development, AI automation, and fintech solutions.",
    images: ['/heroopengraph.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
