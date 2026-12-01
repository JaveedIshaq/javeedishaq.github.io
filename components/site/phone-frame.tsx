import Image from "next/image";

import { cn } from "@/lib/utils";

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

/** A real app screenshot in a thin, quiet device frame. */
export function PhoneFrame({ src, alt, className, priority, sizes = "280px" }: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "relative aspect-[1/2.07] w-full overflow-hidden rounded-[2.4rem] border-[7px] border-[#1C1917] bg-[#1C1917] shadow-[0_30px_60px_-20px_rgba(28,25,23,0.35),0_12px_24px_-12px_rgba(28,25,23,0.2)]",
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="rounded-[1.9rem] object-cover object-top"
      />
    </div>
  );
}
