/**
 * "My Career Overview" / Professional Work Experience section.
 * Adapted from adrianhajdin/3d-portfolio (src/sections/Experience.jsx)
 * https://github.com/adrianhajdin/3d-portfolio
 *
 * Changes vs. original: TypeScript + Next.js, light/dark theme support,
 * grid-based timeline (no viewport-width magic numbers), and the timeline
 * line "fills" itself on scroll instead of using a solid black mask, so it
 * works on top of the transparent particles / Spline background.
 */
"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { EXPERIENCES } from "@/data/experience";
import { cn } from "@/lib/utils";
import TitleHeader from "../ui/title-header";
import GlowCard from "../ui/glow-card";

gsap.registerPlugin(ScrollTrigger);

const ExperienceSection = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Cards slide in from the left
      gsap.utils.toArray<HTMLElement>(".timeline-card").forEach((card) => {
        gsap.from(card, {
          x: -80,
          opacity: 0,
          duration: 1,
          ease: "power2.inOut",
          scrollTrigger: { trigger: card, start: "top 80%" },
        });
      });

      // Each timeline segment fills from top to bottom while scrolling
      gsap.utils.toArray<HTMLElement>(".exp-line-fill").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: line.parentElement,
              start: "top 60%",
              end: "bottom 60%",
              scrub: true,
            },
          }
        );
      });

      // Text blocks fade in
      gsap.utils.toArray<HTMLElement>(".exp-text").forEach((text) => {
        gsap.from(text, {
          opacity: 0,
          y: 30,
          duration: 1,
          ease: "power2.inOut",
          scrollTrigger: { trigger: text, start: "top 70%" },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative z-10 w-full min-h-screen py-24 md:py-32 px-5 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <TitleHeader
          title="Professional Work Experience"
          sub="💼 My Career Overview"
        />

        <div className="mt-20 md:mt-28 space-y-16 xl:space-y-24">
          {EXPERIENCES.map((exp, index) => {
            const isLast = index === EXPERIENCES.length - 1;
            return (
              <div
                key={`${exp.company}-${exp.title}`}
                className={cn(
                  "grid gap-x-5 md:gap-x-10 xl:gap-x-14 gap-y-8",
                  "grid-cols-[auto_minmax(0,1fr)]",
                  "xl:grid-cols-[minmax(0,2fr)_auto_minmax(0,4fr)]"
                )}
              >
                {/* Timeline logo + line */}
                <div className="relative flex justify-center row-span-2 xl:row-span-1 xl:col-start-2 xl:row-start-1">
                  <div
                    className={cn(
                      "absolute top-0 left-1/2 -translate-x-1/2 w-[2px] overflow-hidden",
                      isLast
                        ? "h-full"
                        : "h-[calc(100%+4rem)] xl:h-[calc(100%+6rem)]"
                    )}
                  >
                    <div className="w-full h-full bg-slate-200 dark:bg-zinc-800" />
                    <div className="exp-line-fill gradient-line absolute inset-0 origin-top" />
                  </div>
                  <div
                    className={cn(
                      "relative z-10 flex-none size-12 md:size-16 rounded-full flex justify-center items-center",
                      "border border-slate-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                    )}
                  >
                    <Image
                      src={exp.logoPath}
                      alt={`${exp.company} logo`}
                      width={40}
                      height={40}
                      className="size-6 md:size-9 object-contain"
                    />
                  </div>
                </div>

                {/* Text */}
                <div className="exp-text col-start-2 row-start-1 xl:col-start-3">
                  <h3 className="text-2xl md:text-3xl text-slate-800 dark:text-zinc-100">
                    {exp.title}
                  </h3>
                  <p className="mt-1 font-sans text-lg text-slate-500 dark:text-zinc-400">
                    {exp.company}
                  </p>
                  <p className="my-4 font-sans text-slate-500 dark:text-zinc-400">
                    🗓️&nbsp;{exp.date}
                  </p>
                  <p className="font-sans italic text-[#839CB5]">Responsibilities</p>
                  <ul className="font-sans list-disc ms-5 mt-4 flex flex-col gap-3 text-slate-600 dark:text-zinc-300">
                    {exp.responsibilities.map((item, i) => (
                      <li key={i} className="text-base md:text-lg">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Glow card */}
                <div className="col-start-2 row-start-2 xl:col-start-1 xl:row-start-1">
                  <GlowCard review={exp.review}>
                    {/* Placeholder logos are white/brand-coloured, so give them a dark backdrop in light mode */}
                    <div className="w-fit rounded-lg bg-zinc-900 px-3 py-2 dark:bg-transparent dark:p-0">
                      <Image
                        src={exp.imgPath}
                        alt={`${exp.company}`}
                        width={160}
                        height={48}
                        className="h-10 w-auto object-contain"
                      />
                    </div>
                  </GlowCard>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
