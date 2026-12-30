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
    <div className={`inline-flex items-center gap-2 sm:gap-3 min-w-0 max-w-full select-none ${className}`}>
      <div className="relative h-9 w-9 sm:h-11 sm:w-11 shrink-0 flex items-center justify-center">
        <Image
          src="/images/osa-emblem.png"
          alt="Octopus Science Academy Emblem"
          width={48}
          height={48}
          priority
          className="h-9 w-9 sm:h-11 sm:w-11 object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.6)]"
        />
      </div>

      {!compact && (
        <div className="flex flex-col leading-none min-w-0">
          <span className="font-display text-[11px] min-[390px]:text-xs sm:text-sm xl:text-base font-bold tracking-[0.04em] sm:tracking-[0.05em] text-white uppercase truncate">
            Octopus Science Academy
          </span>
          <span className="text-[8.5px] min-[390px]:text-[9.5px] sm:text-[10px] font-medium tracking-[0.1em] sm:tracking-[0.14em] text-[#A5A7AE] uppercase mt-1 truncate">
            Learn • <span className="text-[#FF7043]">Grow</span> • Succeed
          </span>
        </div>
      )}
    </div>
  );
}
