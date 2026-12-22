import React from "react";
import Image from "next/image";

export default function InteractivePortrait() {
  return (
    <div className="pointer-events-none relative flex flex-col items-center select-none">
      {/* Ambient deep crimson glow behind the subject */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[12%] left-1/2 -z-10 h-[66%] w-[56%] -translate-x-1/2 rounded-full bg-[#8D0004]/40 blur-[74px]"
      />

      {/* Frameless transparent cutout portrait layered over PORTFOLIO */}
      <div
        className="relative aspect-[4/3] w-[390px] sm:w-[520px] md:w-[680px] lg:w-[800px]"
        style={{
          maskImage:
            "linear-gradient(to bottom, black 74%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 74%, transparent 100%)",
        }}
      >
        <Image
          src="/dil1.png"
          alt="Md Dilshad Alam"
          fill
          priority
          sizes="(max-width: 640px) 390px, (max-width: 768px) 520px, (max-width: 1024px) 680px, 800px"
          className="object-contain object-bottom brightness-[0.94] contrast-[1.06] drop-shadow-[0_0_30px_rgba(141,0,4,0.34)]"
        />
      </div>
    </div>
  );
}
