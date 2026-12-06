"use client";

import { motion } from "framer-motion";
import { links } from "@/lib/data";
import Link from "next/link";
import clsx from "clsx";
import { useActiveSectionContext } from "@/context/active-section-context";

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();

  return (
    <header className="relative z-[999]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-2 h-[3.25rem] w-[calc(100%-1rem)] max-w-[36rem] -translate-x-1/2 rounded-full border border-white/40 bg-white/80 shadow-lg shadow-black/[0.03] backdrop-blur-lg dark:border-white/10 dark:bg-gray-950/75"
      />

      <nav
        aria-label="Main navigation"
        className="fixed left-1/2 top-[0.2rem] z-[1000] w-[calc(100%-1.25rem)] max-w-[35rem] -translate-x-1/2"
      >
        <ul className="no-scrollbar flex w-full items-center justify-start gap-0 overflow-x-auto overscroll-x-contain whitespace-nowrap px-1.5 py-2 text-xs font-medium text-gray-500 sm:justify-center sm:gap-3 sm:px-2 sm:text-sm">
          {links.map((link) => (
            <motion.li
              className="relative flex shrink-0 items-center justify-center"
              key={link.hash}
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <Link
                aria-current={
                  activeSection === link.name ? "location" : undefined
                }
                className={clsx(
                  "relative flex items-center justify-center rounded-full px-2 py-3 transition hover:text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 dark:text-gray-400 dark:hover:text-white sm:px-3",
                  activeSection === link.name &&
                    "text-gray-950 dark:text-white",
                )}
                href={link.hash}
                onClick={() => {
                  setActiveSection(link.name);
                  setTimeOfLastClick(Date.now());
                }}
              >
                {link.name}
                {link.name === activeSection && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-gray-100 dark:bg-gray-800"
                    layoutId="activeSection"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
