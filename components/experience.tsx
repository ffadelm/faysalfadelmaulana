"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  LuArrowUpRight,
  LuBookOpen,
  LuBriefcaseBusiness,
  LuCalendarDays,
  LuGraduationCap,
  LuMapPin,
  LuMicroscope,
} from "react-icons/lu";
import SectionHeading from "./section-heading";
import { useSectionInView } from "@/lib/hooks";
import { educationData, workExperienceData, publicationData } from "@/lib/data";

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

function Meta({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 dark:text-white/55">
      {icon}
      {children}
    </span>
  );
}

export default function Experience() {
  const { ref } = useSectionInView("Experience");

  return (
    <section
      id="experience"
      ref={ref}
      aria-labelledby="experience-heading"
      className="section-container mb-28 w-full max-w-[58rem] scroll-mt-28 sm:mb-32"
    >
      <SectionHeading id="experience-heading">
        Education & experience
      </SectionHeading>
      <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-7 text-gray-600 dark:text-white/60 sm:mb-10 sm:text-base">
        A journey shaped by continuous learning, building digital products, and
        exploring the possibilities of artificial intelligence.
      </p>

      <div className="grid min-w-0 grid-cols-1 gap-8 md:gap-10 lg:grid-cols-2 lg:gap-8">
        {/* Education */}
        <div className="min-w-0">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-900 text-white shadow-sm dark:bg-white dark:text-gray-900">
              <LuGraduationCap size={19} />
            </span>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Education
              </h3>
              <p className="text-xs text-gray-500 dark:text-white/50">
                Academic background
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {educationData.map((item, index) => (
              <motion.article
                key={item.institution}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative min-w-0 overflow-hidden rounded-2xl border border-black/[0.07] bg-white/80 p-5 shadow-sm shadow-black/[0.03] transition duration-300 hover:-translate-y-1 hover:border-black/[0.13] hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/10 dark:hover:border-white/20 sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-[11px] font-medium text-gray-600 dark:bg-white/10 dark:text-white/65">
                    <LuCalendarDays size={12} /> {item.date}
                  </span>
                  <span className="rounded-full border border-emerald-600/15 bg-emerald-500/[0.08] px-2.5 py-1 text-[10px] font-medium tracking-wide text-emerald-700 dark:border-emerald-400/20 dark:text-emerald-300">
                    Completed
                  </span>
                </div>

                <h4 className="text-base font-semibold leading-snug text-gray-900 dark:text-white sm:text-lg">
                  {item.degree}
                </h4>
                <p className="mt-1.5 font-medium text-gray-700 dark:text-white/75">
                  {item.institution}
                </p>
                <Meta icon={<LuMapPin size={12} />}>{item.location}</Meta>

                <div className="my-4 h-px bg-gray-100 dark:bg-white/10" />
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-500 dark:text-white/45">
                  {item.detailLabel}
                </p>
                <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-white/65">
                  {item.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Professional experience */}
        <div className="min-w-0">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-900 text-white shadow-sm dark:bg-white dark:text-gray-900">
              <LuBriefcaseBusiness size={18} />
            </span>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Professional experience
              </h3>
              <p className="text-xs text-gray-500 dark:text-white/50">
                Work & research
              </p>
            </div>
          </div>

          <div className="relative space-y-4 before:absolute before:bottom-8 before:left-[15px] before:top-8 before:w-px before:bg-gray-200 dark:before:bg-white/10">
            {workExperienceData.map((item, index) => (
              <motion.article
                key={`${item.role}-${item.organization}`}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative ml-0 min-w-0 rounded-2xl border border-black/[0.07] bg-white/80 p-5 pl-12 shadow-sm shadow-black/[0.03] transition duration-300 hover:-translate-y-1 hover:border-black/[0.13] hover:shadow-md dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/10 dark:hover:border-white/20 sm:p-6 sm:pl-12"
              >
                <span className="absolute left-[7px] top-6 z-[1] flex h-[18px] w-[18px] items-center justify-center rounded-full border-[5px] border-white bg-gray-400 dark:border-[#171717] dark:bg-gray-500" />
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <Meta icon={<LuCalendarDays size={12} />}>{item.date}</Meta>
                  {item.current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/[0.08] px-2.5 py-1 text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />{" "}
                      Current
                    </span>
                  )}
                </div>
                <h4 className="text-base font-semibold leading-snug text-gray-900 dark:text-white sm:text-lg">
                  {item.role}
                </h4>
                <p className="mt-1.5 font-medium text-gray-700 dark:text-white/75">
                  {item.organization}
                </p>
                <Meta icon={<LuMapPin size={12} />}>{item.location}</Meta>
                <p className="mt-4 text-sm leading-6 text-gray-600 dark:text-white/65">
                  {item.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-600 dark:bg-white/[0.07] dark:text-white/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Research highlight */}
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="relative mt-10 overflow-hidden rounded-2xl border border-black/[0.07] bg-gradient-to-br from-gray-50 to-white p-5 shadow-sm dark:border-white/10 dark:from-white/[0.07] dark:to-white/[0.025] sm:mt-12 sm:p-7"
      >
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gray-200/50 blur-3xl dark:bg-white/[0.05]" />
        <div className="relative">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-gray-800 shadow-sm dark:bg-white/10 dark:text-white">
                <LuMicroscope size={19} />
              </span>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Research & publication
                </h3>
                <p className="text-xs text-gray-500 dark:text-white/50">
                  Selected academic work
                </p>
              </div>
            </div>
            <span className="rounded-full border border-emerald-600/15 bg-emerald-500/[0.08] px-3 py-1 text-[11px] font-medium text-emerald-700 dark:border-emerald-400/20 dark:text-emerald-300">
              First Author · IEEE Xplore
            </span>
          </div>

          <h4 className="max-w-4xl break-words text-base font-semibold leading-7 text-gray-900 dark:text-white sm:text-lg">
            {publicationData.title}
          </h4>
          <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-white/60">
            {publicationData.conference}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Meta icon={<LuCalendarDays size={12} />}>
              {publicationData.date}
            </Meta>
            <Meta icon={<LuBookOpen size={12} />}>
              {publicationData.publisher}
            </Meta>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.06] pt-4 dark:border-white/10">
            <span className="min-w-0 break-all text-xs text-gray-500 dark:text-white/45">
              DOI: {publicationData.doi}
            </span>
            <a
              href={`https://doi.org/${publicationData.doi}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gray-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-white/85"
            >
              View publication <LuArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </motion.article>
    </section>
  );
}
