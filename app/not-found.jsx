import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#120708] px-5 py-24 text-[#E6D8C5]">
      <div
        aria-hidden="true"
        className="glow-crimson-center pointer-events-none absolute inset-0 opacity-75"
      />
      <div className="relative z-10 max-w-md rounded-3xl border border-[#1F1C18]/15 bg-[#F6F1EA] p-10 text-center text-[#1F1C18] shadow-2xl">
        <p className="font-mono-tech text-[11px] font-semibold tracking-[0.26em] text-[#8D0004] uppercase">
          ERROR 404
        </p>
        <h1 className="font-reel mt-3 text-6xl font-extrabold tracking-tight text-[#1F1C18] uppercase">
          PAGE NOT FOUND.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#1F1C18]/75">
          The page you are looking for does not exist in this portfolio archive.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#8D0004] px-6 py-3 text-[11px] font-bold tracking-[0.2em] text-[#F6F1EA] uppercase transition-colors hover:bg-[#6E0003]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Return Home
        </Link>
      </div>
    </div>
  );
}
