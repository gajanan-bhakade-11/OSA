import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { siteConfig } from "@/config/siteConfig";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101114",
};

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Octopus Science Academy | MHT-CET, JEE & NEET Coaching in Washim",
    template: "%s | Octopus Science Academy",
  },
  description:
    "Octopus Science Academy offers structured, concept-based coaching for Class 11 & 12 Science, MHT-CET, JEE Main & Advanced, and NEET preparation in Washim, Maharashtra.",
  keywords: [
    "Octopus Science Academy",
    "Best MHT-CET Classes in Washim",
    "JEE Coaching Classes in Washim",
    "NEET Coaching Classes in Washim",
    "Science Coaching Classes",
    "MHT-CET Preparation Washim",
    "Class 11 12 Science Coaching",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: "Octopus Science Academy",
    title: "Octopus Science Academy | MHT-CET, JEE & NEET Coaching",
    description:
      "Unlock your academic potential with expert guidance, structured learning, and focused preparation for MHT-CET, JEE and NEET at Octopus Science Academy.",
    images: [
      {
        url: "/images/hero-teacher.jpg",
        width: 1200,
        height: 900,
        alt: "Octopus Science Academy classroom instruction",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Octopus Science Academy | MHT-CET, JEE & NEET Coaching",
    description:
      "Structured learning, conceptual clarity, and focused preparation for MHT-CET, JEE, and NEET.",
    images: ["/images/hero-teacher.jpg"],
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
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    description:
      "Educational coaching institute specializing in MHT-CET, JEE Main & Advanced, and NEET preparation.",
    telephone: "+91 77092 04476",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bank of Baroda, Mauli Nagar",
      addressLocality: siteConfig.locationCity,
      addressRegion: siteConfig.locationState,
      postalCode: "444505",
      addressCountry: "IN",
    },
    areaServed: "Washim, Maharashtra",
    sameAs: siteConfig.socials.map((s) => s.href),
  };

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} dark`}>
      <body className="bg-[#101114] text-white antialiased selection:bg-[#FF7043]/30 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}

        {children}
      </body>
    </html>
  );
}
