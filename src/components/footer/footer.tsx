import React from "react";
import Link from "next/link";
import { footer } from "./config";
import { Button } from "../ui/button";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="flex w-full shrink-0 flex-col items-center gap-2 border-t border-border px-4 py-6 sm:flex-row md:px-6 sm:justify-between">
      <div className="flex flex-col items-center sm:items-start gap-1">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          © {year} {config.author}. All rights reserved.
        </p>
        {/* Credits: please keep this line to acknowledge the original authors */}
        <p className="text-[10px] font-sans text-gray-500/80 dark:text-gray-500 text-center sm:text-left">
          Built on{" "}
          <a
            href="https://github.com/Abhiz2411/3D-interactive-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 hover:underline"
          >
            3D-interactive-portfolio
          </a>{" "}
          by Abhijit Zende · Experience section inspired by{" "}
          <a
            href="https://github.com/adrianhajdin/3d-portfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 hover:underline"
          >
            Adrian Hajdin
          </a>
        </p>
      </div>
      <SocialMediaButtons />
      <nav className="flex gap-4 sm:gap-6 z-10">
        {footer.map((link, index) => {
          const { title, href } = link;

          return (
            <Link
              className="text-xs underline-offset-4 hover:underline"
              href={href}
              key={`l_${index}`}
            >
              <Button variant={"link"}>{title}</Button>
            </Link>
          );
        })}
      </nav>
    </footer>
  );
}

export default Footer;
