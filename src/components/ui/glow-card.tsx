/**
 * Card with a border glow that follows the mouse cursor.
 * Adapted from adrianhajdin/3d-portfolio (src/components/GlowCard.jsx)
 * https://github.com/adrianhajdin/3d-portfolio
 *
 * Changes vs. original: TypeScript, single ref (original used an unused
 * index-based ref array), light/dark theme support, Tailwind v3 classes.
 */
"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type GlowCardProps = {
  review: string;
  rating?: number;
  className?: string;
  children?: ReactNode;
};

const GlowCard = ({ review, rating = 5, className, children }: GlowCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Rotate the conic-gradient glow towards the mouse position
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;

    let angle = Math.atan2(mouseY, mouseX) * (180 / Math.PI);
    angle = (angle + 360) % 360;

    card.style.setProperty("--start", String(angle + 60));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "glow-card timeline-card rounded-xl p-8 md:p-10",
        "border border-slate-200 bg-white/70",
        "dark:border-zinc-800 dark:bg-zinc-950/70 backdrop-blur-sm",
        className
      )}
    >
      <div className="glow" />
      <div className="flex items-center gap-1 mb-5">
        {Array.from({ length: rating }, (_, i) => (
          <Image
            key={i}
            src="/assets/experience/star.png"
            alt="star"
            width={20}
            height={20}
            className="size-5 invert opacity-70 dark:invert-0 dark:opacity-100"
          />
        ))}
      </div>
      <p className="mb-5 font-sans text-base md:text-lg text-slate-600 dark:text-zinc-400">
        {review}
      </p>
      {children}
    </div>
  );
};

export default GlowCard;
