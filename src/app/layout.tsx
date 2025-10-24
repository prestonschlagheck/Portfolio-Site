import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Preston Schlagheck | Finance & Computer Science Portfolio",
  description: "Preston Schlagheck - Finance and Computer Science student at USC. Web developer specializing in AI-driven tools, healthcare education platforms, and financial technology solutions. View my projects and experience.",
  keywords: [
    "Preston Schlagheck",
    "portfolio",
    "finance student",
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
    icon: '/favicon.png',
    apple: '/profile-new.png',
  },
  openGraph: {
    title: "Preston Schlagheck | Finance & Computer Science Portfolio",
    description: "Finance and Computer Science student at USC specializing in web development, AI automation, and fintech solutions. Explore my projects including healthcare education platforms and investment technology.",
    type: "website",
    siteName: "Preston Schlagheck Portfolio",
    url: "https://prestonschlagheck.com",
    images: [
      {
        url: '/profile-new.png',
        width: 500,
        height: 500,
        alt: 'Preston Schlagheck',
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Preston Schlagheck | Finance & Computer Science Portfolio",
    description: "Finance and Computer Science student at USC specializing in web development, AI automation, and fintech solutions.",
    images: ['/profile-new.png'],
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
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
