import type { Metadata, Viewport } from "next";
import {
  Bodoni_Moda,
  DM_Sans,
  Great_Vibes,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  MotionRoot,
  ScrollProgressRule,
} from "@/components/MotionPrimitives";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-bodoni-moda",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://dilshadalam.com"),
  title: {
    default: "Md Dilshad Alam — Independent Full-Stack Developer (MERN & Next.js)",
    template: "%s | Dilshad Alam",
  },
  description:
    "Dark luxury editorial portfolio of Md Dilshad Alam, an Independent Full-Stack Developer based in India (Patna, Bihar) working worldwide. Building fast, scalable MERN & Next.js web platforms.",
  keywords: [
    "Md Dilshad Alam",
    "Dilshad Alam",
    "Independent Full-Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Creators Kit",
    "Zinmatt Support CRM",
    "Zinmatt Foundation",
    "Patna Developer",
  ],
  authors: [{ name: "Md Dilshad Alam", url: "https://dilshadalam.com" }],
  creator: "Md Dilshad Alam",
  publisher: "Md Dilshad Alam",
  alternates: {
    canonical: "https://dilshadalam.com",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://dilshadalam.com",
    siteName: "DILSHAD ALAM — Portfolio",
    title: "Md Dilshad Alam — Independent Full-Stack Developer",
    description:
      "Clean architecture, bold interfaces, and production MERN & Next.js apps that actually convert.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md Dilshad Alam — Independent Full-Stack Developer",
    description:
      "I help founders and businesses turn ideas into fast, scalable MERN & Next.js web platforms.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${dmSans.variable} ${jetbrainsMono.variable} ${greatVibes.variable}`}
    >
      <body className="min-h-screen bg-[#0A0505] text-[#E6D8C5] antialiased selection:bg-[#8D0004] selection:text-[#E6D8C5]">
        {/* Global subtle cinematic film-grain overlay */}
        <div
          aria-hidden="true"
          className="film-grain-overlay pointer-events-none fixed inset-0 z-[65] opacity-[0.045]"
        />
        <MotionRoot>
          <ScrollProgressRule />
          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </MotionRoot>
      </body>
    </html>
  );
}
