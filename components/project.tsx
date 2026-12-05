"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { LuArrowUpRight } from "react-icons/lu";
import { projectsData } from "@/lib/data";

type ProjectProps = (typeof projectsData)[number];

export default function Project({
  title,
  description,
  tags,
  url,
  imageUrl,
  category,
}: ProjectProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4 }}
      className="group min-w-0 overflow-hidden rounded-2xl border border-black/[0.07] bg-white/80 shadow-sm shadow-black/[0.025] transition duration-300 hover:-translate-y-1 hover:border-black/[0.14] hover:shadow-lg hover:shadow-black/[0.06] dark:border-white/10 dark:bg-white/[0.045] dark:hover:border-white/20 dark:hover:shadow-black/20"
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title} project in a new tab`}
        className="flex h-full flex-col rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gray-500"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-gray-100 dark:bg-white/[0.06]">
          <Image
            src={imageUrl}
            alt={`${title} project preview`}
            width={960}
            height={600}
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 440px"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.035]"
          />
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full bg-gray-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-gray-600 dark:bg-white/[0.08] dark:text-white/60">
              {category}
            </span>
            <LuArrowUpRight
              className="shrink-0 text-gray-400 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gray-900 dark:group-hover:text-white"
              size={18}
              aria-hidden="true"
            />
          </div>
          <h3 className="text-base font-semibold leading-snug text-gray-900 dark:text-white sm:text-lg">
            {title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-6 text-gray-600 dark:text-white/60">
            {description}
          </p>
          <ul
            className="mt-4 flex flex-wrap gap-1.5"
            aria-label={`${title} technologies`}
          >
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-lg bg-gray-100 px-2.5 py-1 text-[10px] font-medium text-gray-600 dark:bg-white/[0.07] dark:text-white/60"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </a>
    </motion.article>
  );
}
