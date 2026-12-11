import type { Metadata, Viewport } from "next";
import { Montserrat, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/content/profile";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#101A22",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://shivams-portfolio-delta.vercel.app"
  ),
  title: {
    default: "STILL CLIMBING. — Shivam Purohit | One Mountain. Two Routes.",
    template: "%s | STILL CLIMBING. — Shivam Purohit",
  },
  description:
    "Interactive alpine portfolio of Shivam Purohit — growth, strategy, product, and operations across Furlenco, Rapido, Yocket, FrontRow, and Masters' Union. One mountain, two routes: The Builder & The Explorer.",
  keywords: [
    "Shivam Purohit",
    "Still Climbing",
    "Growth Strategy",
    "Category Management",
    "Marketplace Operations",
    "Masters Union",
    "Furlenco",
    "Rapido",
    "Yocket",
    "FrontRow",
    "Portfolio",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.linkedin }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "STILL CLIMBING. — Shivam Purohit",
    description:
      "ONE MOUNTAIN. TWO ROUTES. A journey of building and becoming — interactive portfolio of Shivam Purohit.",
    siteName: "STILL CLIMBING.",
    images: [
      {
        url: "/images/og-still-climbing.jpg",
        width: 1200,
        height: 675,
        alt: "STILL CLIMBING. — Shivam Purohit — ONE MOUNTAIN. TWO ROUTES.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "STILL CLIMBING. — Shivam Purohit",
    description: "ONE MOUNTAIN. TWO ROUTES. A journey of building and becoming.",
    images: ["/images/og-still-climbing.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    url:
      process.env.NEXT_PUBLIC_SITE_URL ||
      "https://shivams-portfolio-delta.vercel.app",
    email: `mailto:${PROFILE.email}`,
    sameAs: [PROFILE.linkedin],
    jobTitle: "PGP Candidate — Technology & Business Management | Growth & Strategy",
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Masters' Union",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "Amity University",
      },
    ],
    description: PROFILE.summary,
  };

  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen bg-deep-alpine text-midnight-alpine antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
