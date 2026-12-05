"use client";

import SectionHeading from "./section-heading";
import { skillGroups } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";
import { LuBrainCircuit, LuCode, LuDatabase, LuPalette } from "react-icons/lu";

const groupIcons = [LuCode, LuBrainCircuit, LuDatabase, LuPalette];

export default function Skills() {
  const { ref } = useSectionInView("Skills");

  return (
    <section
      id="skills"
      ref={ref}
      aria-labelledby="skills-heading"
      className="section-container mb-28 max-w-[58rem] scroll-mt-28 sm:mb-32"
    >
      <SectionHeading id="skills-heading">Skills & technologies</SectionHeading>
      <p className="mx-auto -mt-3 mb-8 max-w-2xl text-center text-sm leading-7 text-gray-600 dark:text-white/60 sm:text-base">
        Tools and technologies I use across software development, AI research,
        and design.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {skillGroups.map((group, index) => {
          const Icon = groupIcons[index];
          return (
            <motion.article
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="rounded-2xl border border-black/[0.07] bg-white/75 p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.04] sm:p-6"
            >
              <div className="mb-2 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-100 text-gray-700 dark:bg-white/[0.08] dark:text-white/75">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {group.category}
                </h3>
              </div>
              <p className="mb-4 text-xs leading-5 text-gray-500 dark:text-white/50">
                {group.description}
              </p>
              <ul
                className="flex flex-wrap gap-2"
                aria-label={`${group.category} skills`}
              >
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-black/[0.06] bg-gray-50 px-3 py-1.5 text-xs font-medium text-gray-700 dark:border-white/[0.06] dark:bg-white/[0.06] dark:text-white/70"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
