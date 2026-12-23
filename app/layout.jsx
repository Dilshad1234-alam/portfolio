import { Kanit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MotionRoot } from "@/components/MotionPrimitives";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-kanit",
  display: "swap",
});

export const viewport = {
  themeColor: "#0C0C0C",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL("https://dilshadalam.com"),
  title: {
    default: "Dilshad Alam — Full-Stack Developer",
    template: "%s | Dilshad Alam",
  },
  description:
    "Portfolio of Md Dilshad Alam, a Full-Stack Developer (MERN & Next.js) based in Patna, Bihar, India. Crafting fast, scalable web platforms, e-commerce systems, CRMs, and custom deployments.",
  keywords: [
    "Md Dilshad Alam",
    "Dilshad Alam",
    "Full-Stack Developer",
    "MERN Stack Developer",
    "Next.js Developer",
    "JavaScript Developer",
    "Creators Kit",
    "Zinmatt Courses",
    "LensLoom",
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
    siteName: "Dilshad Alam — Full-Stack Developer",
    title: "Dilshad Alam — Full-Stack Developer",
    description:
      "A full-stack developer driven by crafting fast and scalable MERN & Next.js web platforms.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dilshad Alam — Full-Stack Developer",
    description:
      "A full-stack developer driven by crafting fast and scalable MERN & Next.js web platforms.",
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
    <html lang="en" className={kanit.variable}>
      <body className="min-h-screen overflow-x-clip bg-[#0C0C0C] font-sans text-[#D7E2EA] antialiased selection:bg-[#7621B0] selection:text-white">
        <MotionRoot>
          <Navbar />
          <main className="relative min-h-screen overflow-x-clip bg-[#0C0C0C]">
            {children}
          </main>
          <Footer />
        </MotionRoot>
      </body>
    </html>
  );
}
