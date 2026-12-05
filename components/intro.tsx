"use client";

import Avatar from "@/public/avatar.jpeg";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { BsArrowRight, BsLinkedin } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { FaGithubSquare } from "react-icons/fa";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section
      ref={ref}
      id="home"
      aria-labelledby="intro-title"
      className="section-container mb-28 max-w-[50rem] scroll-mt-28 text-center sm:mb-32"
    >
      <div className="flex items-center justify-center">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 180, damping: 18 }}
          >
            <Image
              src={Avatar}
              alt="Portrait of Faysal Fadel Maulana"
              width={192}
              height={192}
              quality={92}
              priority
              className="h-24 w-24 rounded-full border-[0.35rem] border-white object-cover shadow-xl dark:border-white/10"
            />
          </motion.div>
          <motion.span
            aria-hidden="true"
            className="absolute bottom-0 right-0 text-3xl"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 125, delay: 0.1 }}
          >
            👋
          </motion.span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.5 }}
        className="mx-auto mt-6 max-w-[46rem] px-2"
      >
        <p className="mb-2 text-lg font-medium tracking-wide text-gray-500 dark:text-white/55">
          Hello, I&apos;m Faysal Fadel Maulana
        </p>
        <h1
          id="intro-title"
          className="text-3xl font-bold leading-tight tracking-tight text-gray-900 dark:text-white sm:text-5xl"
        >
          Software Developer{" "}
          <span className="font-medium text-gray-500 dark:text-white/55">
            &
          </span>{" "}
          AI Researcher
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-7 text-gray-600 dark:text-white/65 sm:text-lg sm:leading-8">
          I build web applications and explore Computer Vision for medical image
          analysis, connecting software engineering with practical AI research.
        </p>
      </motion.div>

      <motion.div
        className="mt-8 flex flex-wrap items-center justify-center gap-3 px-2 text-sm font-medium sm:text-base"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.5 }}
      >
        <Link
          href="#contact"
          className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-white outline-none transition hover:-translate-y-0.5 hover:bg-gray-700 focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 active:scale-[0.98] dark:bg-white dark:text-gray-900 dark:hover:bg-white/85"
          onClick={() => {
            setActiveSection("Contact");
            setTimeOfLastClick(Date.now());
          }}
        >
          Contact me{" "}
          <BsArrowRight className="opacity-70 transition group-hover:translate-x-1" />
        </Link>

        <a
          className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-black/10 bg-white/80 px-6 py-3 text-gray-800 transition hover:-translate-y-0.5 hover:bg-white focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
          href="/CV.pdf"
          download
        >
          Download CV{" "}
          <HiDownload className="opacity-60 transition group-hover:translate-y-0.5" />
        </a>

        <a
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white/80 text-gray-700 transition hover:-translate-y-0.5 hover:text-gray-950 focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 dark:border-white/10 dark:bg-white/10 dark:text-white/70 dark:hover:text-white"
          href="https://www.linkedin.com/in/faysal-fadel-maulana/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Faysal's LinkedIn profile in a new tab"
        >
          <BsLinkedin size={18} />
        </a>

        <a
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white/80 text-gray-700 transition hover:-translate-y-0.5 hover:text-gray-950 focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 dark:border-white/10 dark:bg-white/10 dark:text-white/70 dark:hover:text-white"
          href="https://github.com/ffadelm"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Faysal's GitHub profile in a new tab"
        >
          <FaGithubSquare size={19} />
        </a>
      </motion.div>
    </section>
  );
}
