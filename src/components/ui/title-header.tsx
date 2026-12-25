/**
 * Section title with a pill badge.
 * Adapted from adrianhajdin/3d-portfolio (src/components/TitleHeader.jsx)
 * https://github.com/adrianhajdin/3d-portfolio
 */
import { cn } from "@/lib/utils";
import { BoxReveal } from "../reveal-animations";

type TitleHeaderProps = {
  title: string;
  sub: string;
  className?: string;
};

const TitleHeader = ({ title, sub, className }: TitleHeaderProps) => {
  return (
    <div className={cn("flex flex-col items-center gap-5", className)}>
      <div
        className={cn(
          "w-fit rounded-full px-4 py-2 text-sm md:text-base whitespace-nowrap font-sans",
          "border border-slate-300 bg-white/70 text-slate-700",
          "dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 backdrop-blur-sm"
        )}
      >
        <p>{sub}</p>
      </div>
      <BoxReveal width="100%">
        <h2
          className={cn(
            "bg-clip-text text-4xl text-center text-transparent md:text-6xl",
            "bg-gradient-to-b from-black/80 to-black/50",
            "dark:bg-gradient-to-b dark:from-white/80 dark:to-white/20 dark:bg-opacity-50"
          )}
        >
          {title}
        </h2>
      </BoxReveal>
    </div>
  );
};

export default TitleHeader;
