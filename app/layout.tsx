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
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0C0D10",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: "Maniraj Sharma | Full-Stack Developer & Software Engineering Student",
    template: "%s | Maniraj Sharma",
  },
  description:
    "Maniraj Sharma is a full-stack developer and Computer Science and Engineering student focused on web applications, backend development, business systems, Java, and software engineering.",
  keywords: [
    "Maniraj Sharma",
    "ManirajSharma",
    "Mani Raj Sharma",
    "Maniraj Sharma portfolio",
    "Maniraj Sharma developer",
    "Full-Stack Developer",
    "Software Engineer",
    "Backend Developer",
    "Java Developer",
    "Spring Boot",
    "PostgreSQL",
    "Supabase",
    "SRM IST",
  ],
  authors: [{ name: "Maniraj Sharma", url: "https://www.manirajsharma.com.np" }],
  creator: "Maniraj Sharma",
  metadataBase: new URL("https://www.manirajsharma.com.np"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Maniraj Sharma | Full-Stack Developer & Software Engineering Student",
    description:
      "Maniraj Sharma is a full-stack developer and Computer Science and Engineering student focused on web applications, backend development, business systems, Java, and software engineering.",
    url: "https://www.manirajsharma.com.np",
    siteName: "Maniraj Sharma",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maniraj Sharma | Full-Stack Developer & Software Engineering Student",
    description:
      "Maniraj Sharma is a full-stack developer and Computer Science and Engineering student focused on web applications, backend development, business systems, Java, and software engineering.",
    creator: "@maniraj989",
  },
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
        "@id": "https://www.manirajsharma.com.np/#person",
        name: "Maniraj Sharma",
        alternateName: ["ManirajSharma", "Mani Raj Sharma", "manirajsharma"],
        jobTitle: "Full-Stack Developer & Software Engineering Student",
        description:
          "Computer Science and Engineering student and full-stack developer focused on web applications, backend development, business systems, Java, and software engineering.",
        url: "https://www.manirajsharma.com.np",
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
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.manirajsharma.com.np/#website",
        url: "https://www.manirajsharma.com.np",
        name: "Maniraj Sharma Portfolio",
        description:
          "Personal portfolio of Maniraj Sharma, showcasing full-stack web applications, business systems, and engineering projects.",
        publisher: {
          "@id": "https://www.manirajsharma.com.np/#person",
        },
      },
      {
        "@type": "ProfilePage",
        "@id": "https://www.manirajsharma.com.np/#profilepage",
        url: "https://www.manirajsharma.com.np",
        name: "Maniraj Sharma | Profile",
        mainEntity: {
          "@id": "https://www.manirajsharma.com.np/#person",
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
