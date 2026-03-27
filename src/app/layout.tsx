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
  title: "Portfolio | PS",
  description: "Preston Schlagheck - Finance and Business Analytics student at USC. Web developer specializing in AI-driven tools, healthcare education platforms, and financial technology solutions. View my projects and experience.",
  keywords: [
    "Preston Schlagheck",
    "portfolio",
    "finance student",
    "business analytics",
    "computer science",
    "USC",
    "University of South Carolina",
    "web developer",
    "fintech",
    "AI automation",
    "healthcare education",
    "Next.js developer",
    "React developer",
    "full-stack developer",
    "financial technology",
    "investment technology",
    "PubMed integration",
    "learning platforms"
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
        alt: 'Preston Schlagheck Portfolio',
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
