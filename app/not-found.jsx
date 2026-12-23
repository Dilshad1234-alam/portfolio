import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] w-full items-center justify-center bg-[#0C0C0C] px-5 py-24 text-[#D7E2EA]">
      <div className="max-w-md rounded-[36px] border-2 border-[#D7E2EA]/25 bg-[#121214] p-10 text-center">
        <p className="text-xs font-medium tracking-[0.24em] text-[#D7E2EA]/55 uppercase">
          Error 404
        </p>
        <h1 className="hero-heading mt-2 text-5xl font-black uppercase">
          Not Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed font-light text-[#D7E2EA]/75">
          The page you are looking for does not exist in this portfolio archive.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-3 text-xs font-semibold tracking-wider text-[#D7E2EA] uppercase transition-colors hover:bg-[#D7E2EA]/10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
}
