import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});

const SITE_URL = "https://dayvid0.github.io/okullo-portfolio/";
const SITE_TITLE =
  "Okullo David — Software Developer | Backend, AI & Systems Integration";
const SITE_DESCRIPTION =
  "Portfolio of Okullo David, a software developer in Kampala specializing in Python, FastAPI, TypeScript, Odoo/ERP integration, and AI systems.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Okullo David — Portfolio",
    type: "website",
    images: [
      {
        url: "/images/og-placeholder.svg",
        width: 1200,
        height: 630,
        alt: "Okullo David — Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@DayVid90794484",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/og-placeholder.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#04060E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#04060E] font-sans text-[15px] leading-[1.6] text-[#F8FAFC] antialiased sm:text-base">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:border focus:border-[#00E5FF] focus:bg-[#04060E] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#F8FAFC] focus:shadow-lg"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
