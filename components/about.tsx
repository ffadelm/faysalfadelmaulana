"use client";

import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      id="about"
      aria-labelledby="about-heading"
      className="section-container mb-28 max-w-[58rem] scroll-mt-28 sm:mb-32"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      viewport={{ once: true, amount: 0.15 }}
    >
      <div className="mx-auto max-w-[46rem] text-center leading-8">
        <SectionHeading id="about-heading">About me</SectionHeading>
        <p className="mb-4 text-gray-700 dark:text-white/70">
          I am a Master of Information Technology graduate from{" "}
          <span className="font-medium text-gray-900 dark:text-white">
            Universitas Gadjah Mada
          </span>
          , with an undergraduate background in Information Technology from{" "}
          <span className="font-medium text-gray-900 dark:text-white">
            Universitas Muhammadiyah Yogyakarta
          </span>
          . My interests include Artificial Intelligence, Computer Vision,
          Medical Image Analysis, and Data Analytics.
        </p>
        <p className="text-gray-700 dark:text-white/70">
          My experience combines web application development with biomedical
          Computer Vision research. I build web applications using{" "}
          <span className="font-medium text-gray-900 dark:text-white">
            Laravel and Vue.js
          </span>
          , and implement Deep Learning models with{" "}
          <span className="font-medium text-gray-900 dark:text-white">
            PyTorch, TensorFlow, Transformers, and MONAI
          </span>
          . I am also a first author of a research paper published in the{" "}
          <span className="font-medium text-gray-900 dark:text-white">
            IEEE Xplore Digital Library
          </span>{" "}
          and presented at ICICyTA 2025.
        </p>
      </div>
    </motion.section>
  );
}
