import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0A0505] px-5 py-24 text-[#E6D8C5]">
      <div
        aria-hidden="true"
        className="glow-crimson-center pointer-events-none absolute inset-0 opacity-70"
      />
      <div className="relative z-10 max-w-md border border-[#E6D8C5]/14 bg-[#120808] p-10 text-center">
        <p className="font-mono-tech text-[11px] tracking-[0.26em] text-[#8D0004] uppercase">
          ERROR 404
        </p>
        <h1 className="font-editorial mt-3 text-5xl font-normal tracking-tight text-[#E6D8C5] uppercase">
          Page Not Found.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#A89F94]">
          The page you are looking for does not exist in this portfolio archive.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#8D0004] bg-[#8D0004] px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#E6D8C5] uppercase transition-colors hover:bg-[#B00006]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Return Home
        </Link>
      </div>
    </div>
  );
}
