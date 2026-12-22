import {
  Barlow_Condensed,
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

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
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

export const viewport = {
  themeColor: "#0A0505",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL("https://dilshadalam.com"),
  title: {
    default: "Md Dilshad Alam — Independent Full-Stack Developer (MERN & Next.js)",
    template: "%s | Dilshad Alam",
  },
  description:
    "High-contrast dark luxury portfolio of Md Dilshad Alam, an Independent Full-Stack Developer based in Patna, Bihar, India working worldwide. Building fast, scalable MERN & Next.js web platforms.",
  keywords: [
    "Md Dilshad Alam",
    "Dilshad Alam",
    "Independent Full-Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "JavaScript Developer",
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

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${barlowCondensed.variable} ${dmSans.variable} ${jetbrainsMono.variable} ${greatVibes.variable}`}
    >
      <body className="min-h-screen bg-[#F6F1EA] text-[#1F1C18] antialiased selection:bg-[#8D0004] selection:text-[#F6F1EA]">
        <div
          aria-hidden="true"
          className="film-grain-overlay pointer-events-none fixed inset-0 z-[65] opacity-[0.04]"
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
