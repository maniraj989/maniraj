import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeContext";
import ScrollProgress from "@/components/ScrollProgress";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0C0D10",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const SITE_URL = "https://www.manirajsharma.com.np";
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  title: {
    default: "Maniraj Sharma | Full-Stack Developer & Software Engineer",
    template: "%s | Maniraj Sharma",
  },
  description:
    "Maniraj Sharma is a full-stack developer and Computer Science and Engineering student focused on web applications, backend engineering, business systems, Java, and modern web technologies.",
  keywords: [
    "Maniraj Sharma",
    "ManirajSharma",
    "Mani Raj Sharma",
    "Maniraj Sharma Portfolio",
    "Maniraj Sharma Developer",
    "Maniraj Sharma Software Engineer",
    "Full-Stack Developer",
    "Software Engineering Student",
    "Backend Developer",
    "Java Developer",
    "Spring Boot",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "SRM IST",
  ],
  authors: [{ name: "Maniraj Sharma", url: SITE_URL }],
  creator: "Maniraj Sharma",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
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
  openGraph: {
    title: "Maniraj Sharma | Full-Stack Developer & Software Engineer",
    description:
      "Maniraj Sharma is a full-stack developer and Computer Science and Engineering student focused on web applications, backend engineering, business systems, Java, and modern web technologies.",
    url: `${SITE_URL}/`,
    siteName: "Maniraj Sharma",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maniraj Sharma | Full-Stack Developer & Software Engineer",
    description:
      "Maniraj Sharma is a full-stack developer and Computer Science and Engineering student focused on web applications, backend engineering, business systems, Java, and modern web technologies.",
    creator: "@maniraj989",
  },
  ...(googleSiteVerification
    ? {
        verification: {
          google: googleSiteVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Maniraj Sharma",
        alternateName: ["ManirajSharma", "Mani Raj Sharma", "manirajsharma"],
        jobTitle: "Full-Stack Developer & Software Engineer",
        description:
          "Computer Science and Engineering student at SRM IST and full-stack developer focused on web applications, backend engineering, business systems, Java, and modern web technologies.",
        url: `${SITE_URL}/`,
        sameAs: [
          "https://github.com/maniraj989",
          "https://www.linkedin.com/in/maniraj-sharmma-221b69355/",
        ],
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "SRM Institute of Science and Technology",
        },
        knowsAbout: [
          "Data Structures & Algorithms",
          "Software Engineering",
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Node.js",
          "Express.js",
          "Java",
          "Spring Boot",
          "PostgreSQL",
          "Supabase",
          "MongoDB",
          "MySQL",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Maniraj Sharma Portfolio",
        description:
          "Personal portfolio of Maniraj Sharma, showcasing full-stack web applications, business systems, and engineering projects.",
        publisher: {
          "@id": `${SITE_URL}/#person`,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: "Maniraj Sharma | Full-Stack Developer & Software Engineer",
        mainEntity: {
          "@id": `${SITE_URL}/#person`,
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`dark ${instrumentSerif.variable} ${manrope.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen bg-theme-bg text-theme-text font-sans">
        <ThemeProvider>
          <ScrollProgress />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
