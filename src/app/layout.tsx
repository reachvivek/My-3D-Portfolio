import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/Analytics";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

/** Editorial accent face, used sparingly for headlines. */
const serif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Vivek Kumar Singh · Software Architect",
    template: "%s · Vivek Kumar Singh",
  },
  description:
    "Software developer and architect in the UAE for fintech and banking: MT5 trading platforms for UAE-licensed brokers, payment gateways (N-Genius, e& Payments, MyFatoorah) and KYC workflows. Delivered for BSE, NSDL and CMS Info Systems. Java, .NET, Node.js, Python, React and Angular. Also building AI voice agents for Audi, Porsche and Volkswagen. Open to roles and contracts across Dubai and Abu Dhabi.",
  keywords: [
    "software architect Dubai",
    "software architect Abu Dhabi",
    "software developer UAE",
    "fintech developer Dubai",
    "fintech developer Abu Dhabi",
    "banking software engineer UAE",
    "Java developer Dubai",
    "Java developer Abu Dhabi",
    "payment gateway developer UAE",
    "MT5 developer Dubai",
    "full stack developer Dubai",
    "full stack developer UAE",
    "full stack developer Abu Dhabi",
    "AI developer Dubai",
    "AI developer Abu Dhabi",
    "AI developer UAE",
    "AI voice agent developer UAE",
    "best web developer Dubai",
    "best web developer UAE",
    "Next.js developer Dubai",
    "React developer Dubai",
    "React developer UAE",
    "React developer Abu Dhabi",
    "web developer Abu Dhabi",
    "web developer Dubai",
    "freelance developer Dubai",
    "freelance developer UAE",
    "freelance web developer Dubai",
    "freelance web developer Abu Dhabi",
    "software engineer Dubai",
    "software engineer Abu Dhabi",
    "software engineer UAE",
    "fintech developer Dubai",
    "fintech developer UAE",
    "Node.js developer Dubai",
    "Node.js developer UAE",
    "Python developer Dubai",
    "Three.js developer UAE",
    "hire developer Dubai",
    "hire AI engineer UAE",
    "hire full stack developer Dubai",
    "hire web developer Abu Dhabi",
    "web app development Dubai",
    "web application development UAE",
    "mobile app developer UAE",
    "SaaS developer Dubai",
    "startup developer Dubai",
    "startup CTO Dubai",
    "Vivek Kumar Singh",
    "Vivek Kumar Singh developer",
    "Vivek Kumar Singh Dubai",
    "Vivek Singh developer UAE",
    "Indian developer in Dubai",
    "Indian developer in UAE",
    "MERN stack developer Dubai",
    "TypeScript developer Dubai",
    "Angular developer UAE",
    ".NET developer Dubai",
    "developer GCC",
    "AI engineer GCC",
    "full stack developer Saudi Arabia",
    "web developer Riyadh",
    "AI developer Qatar",
    "software engineer Bahrain",
    "full stack developer Middle East",
    "hire developer GCC",
    "web app development GCC",
    "AI solutions UAE",
    "AI voice agent developer",
    "crisis dashboard developer",
    "fintech engineer Middle East",
  ],
  authors: [{ name: "Vivek Kumar Singh", url: "https://reachvivek.vercel.app" }],
  creator: "Vivek Kumar Singh",
  publisher: "Vivek Kumar Singh",
  metadataBase: new URL("https://reachvivek.vercel.app"),
  openGraph: {
    title:
      "Vivek Kumar Singh · Software Architect",
    description:
      "Top-rated full-stack developer in Dubai, UAE. Engineering AI voice agents for Audi, Porsche & VW. Building fintech platforms for BSE & NSDL. 20+ systems delivered. Available for hire.",
    type: "website",
    locale: "en_AE",
    siteName: "Vivek Kumar Singh",
    url: "https://reachvivek.vercel.app",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vivek Kumar Singh | Full-Stack Developer & AI Engineer in Dubai, UAE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Vivek Kumar Singh · Software Architect",
    description:
      "Top full-stack developer in Dubai. AI voice agents for Audi, Porsche & VW. Fintech for BSE & NSDL. 20+ systems delivered. Hire me.",
    images: ["/og-image.png"],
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
  alternates: {
    canonical: "https://reachvivek.vercel.app",
    languages: {
      "en-AE": "https://reachvivek.vercel.app",
    },
  },
  category: "technology",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  verification: {
    // Add Google Search Console verification when available
    // google: "your-verification-code",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://reachvivek.vercel.app/#person",
  name: "Vivek Kumar Singh",
  givenName: "Vivek",
  familyName: "Singh",
  jobTitle: "Full-Stack Developer & AI Engineer",
  url: "https://reachvivek.vercel.app",
  image: "https://reachvivek.vercel.app/og-image.png",
  email: "mailto:reachviveksingh@gmail.com",
  sameAs: [
    "https://github.com/reachvivek",
    "https://linkedin.com/in/reachvivek",
    "https://instagram.com/rogerthatvivek",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abu Dhabi",
    addressRegion: "Abu Dhabi",
    addressCountry: "AE",
  },
  worksFor: {
    "@type": "Organization",
    name: "Ali and Sons",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Abu Dhabi",
      addressCountry: "AE",
    },
  },
  alumniOf: [
    {
      "@type": "Organization",
      name: "Oneture Technologies",
    },
    {
      "@type": "Organization",
      name: "CMS Info Systems",
    },
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "AI Voice Agents",
    "Full-Stack Development",
    "Next.js",
    "React",
    "Angular",
    "Node.js",
    "Python",
    ".NET Core",
    "TypeScript",
    "MongoDB",
    "PostgreSQL",
    "AWS",
    "Docker",
    "Fintech Development",
    "Web Development",
    "Mobile App Development",
    "SaaS Development",
    "Three.js",
    "WebRTC",
    "Machine Learning",
  ],
  description:
    "Top full-stack developer and AI engineer based in Abu Dhabi, UAE. 5+ years building production systems across AI, fintech, healthcare, and SaaS. 20+ systems delivered for clients including BSE, NSDL, Audi, Porsche, and Volkswagen. Expert in Next.js, React, Node.js, Python, and AI/ML.",
  nationality: {
    "@type": "Country",
    name: "India",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://reachvivek.vercel.app/#website",
  url: "https://reachvivek.vercel.app",
  name: "Vivek Kumar Singh | Full-Stack Developer & AI Engineer",
  description:
    "Portfolio of Vivek Kumar Singh, a top full-stack developer and AI engineer based in Dubai/Abu Dhabi, UAE.",
  publisher: {
    "@id": "https://reachvivek.vercel.app/#person",
  },
  inLanguage: "en-US",
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://reachvivek.vercel.app/#profilepage",
  url: "https://reachvivek.vercel.app",
  name: "Vivek Kumar Singh | Full-Stack Developer & AI Engineer",
  mainEntity: {
    "@id": "https://reachvivek.vercel.app/#person",
  },
  dateCreated: "2024-01-01",
  dateModified: new Date().toISOString().split("T")[0],
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://reachvivek.vercel.app",
      },
    ],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://reachvivek.vercel.app/#service",
  name: "Vivek Kumar Singh - Full-Stack Development & AI Engineering",
  description:
    "Freelance full-stack developer and AI engineer offering web development, AI integration, fintech solutions, and mobile app development services in Dubai, Abu Dhabi, and across the UAE.",
  url: "https://reachvivek.vercel.app",
  image: "https://reachvivek.vercel.app/og-image.png",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Abu Dhabi",
    addressRegion: "Abu Dhabi",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 24.4539,
    longitude: 54.3773,
  },
  areaServed: [
    {
      "@type": "City",
      name: "Dubai",
    },
    {
      "@type": "City",
      name: "Abu Dhabi",
    },
    {
      "@type": "Country",
      name: "United Arab Emirates",
    },
  ],
  serviceType: [
    "Full-Stack Web Development",
    "AI & Machine Learning Engineering",
    "Mobile App Development",
    "Fintech Development",
    "SaaS Development",
    "UI/UX Design",
  ],
  founder: {
    "@id": "https://reachvivek.vercel.app/#person",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="geo.region" content="AE-AZ" />
        <meta name="geo.placename" content="Abu Dhabi" />
        <meta name="geo.position" content="24.4539;54.3773" />
        <meta name="ICBM" content="24.4539, 54.3773" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      </head>
      <body className={`${inter.variable} ${serif.variable} antialiased grain`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
