import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap"
});

const display = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap"
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://astra-admissions.local";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Astra Institute Admissions | Career-Focused Programs, Placements & Scholarships",
    template: "%s | Astra Institute Admissions",
  },
  description:
    "Explore career-focused undergraduate programs at Astra Institute. B.Tech, BBA, B.Sc with mentorship, live projects, internships, and 95% placement support. Apply now for 2026 admissions.",
  keywords: ["Astra Institute", "admissions 2026", "B.Tech", "BBA", "B.Sc Data Science", "college placements", "scholarships", "campus visit"],
  openGraph: {
    title: "Astra Institute Admissions | Shape Your Career-Ready Future",
    description:
      "Modern degrees shaped around mentorship, live projects, internships, and placement preparation. Apply now for 2026.",
    type: "website",
    locale: "en_IN",
    siteName: "Astra Institute Admissions",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Astra Institute — Turn ambition into a career-ready future",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Astra Institute Admissions",
    description:
      "Career-focused undergraduate programs with mentorship, live projects, internships, and placement support.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: baseUrl,
  },
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${display.variable} antialiased`}>{children}</body>
    </html>
  );
}
