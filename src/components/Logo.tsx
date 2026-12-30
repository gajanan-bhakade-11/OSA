import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  compact?: boolean;
  fullLockup?: boolean;
}

export function OctopusScienceLogo({
  className = "",
  compact = false,
  fullLockup = false,
}: LogoProps) {
  if (fullLockup) {
    return (
      <div className={`inline-block select-none ${className}`}>
        <Image
          src="/images/osa-logo.png"
          alt="Octopus Science Academy — We Make, We Develop, We Inspire — Learn, Prepare, Excel"
          width={260}
          height={173}
          className="w-56 sm:w-64 h-auto object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0 flex items-center justify-center">
        <Image
          src="/images/osa-emblem.png"
          alt="Octopus Science Academy Emblem"
          width={48}
          height={48}
          priority
          className="h-11 w-11 sm:h-12 sm:w-12 object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.6)]"
        />
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-xs sm:text-sm xl:text-base font-bold tracking-[0.05em] text-white uppercase whitespace-nowrap">
            Octopus Science Academy
          </span>
          <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.14em] text-[#A5A7AE] uppercase mt-1 whitespace-nowrap">
            Learn • <span className="text-[#FF7043]">Grow</span> • Succeed
          </span>
        </div>
      )}
    </div>
  );
}
