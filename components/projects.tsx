"use client";

import { useMemo, useState } from "react";
import SectionHeading from "./section-heading";
import { projectsData } from "@/lib/data";
import Project from "./project";
import { useSectionInView } from "@/lib/hooks";
import clsx from "clsx";

const filters = [
  "Featured",
  "Web Development",
  "UI/UX Design",
  "Other",
  "All",
] as const;
type ProjectFilter = (typeof filters)[number];

export default function Projects() {
  const { ref } = useSectionInView("Projects", 0.5);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Featured");

  const visibleProjects = useMemo(() => {
    if (activeFilter === "Featured")
      return projectsData.filter((project) => project.featured);
    if (activeFilter === "All") return projectsData;
    return projectsData.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      ref={ref}
      id="projects"
      aria-labelledby="projects-heading"
      className="section-container mb-28 max-w-[58rem] scroll-mt-28 sm:mb-32"
    >
      <SectionHeading id="projects-heading">Selected projects</SectionHeading>
      <p className="mx-auto -mt-3 mb-8 max-w-2xl text-center text-sm leading-7 text-gray-600 dark:text-white/60 sm:text-base">
        A selection of web applications and design work I have contributed to.
      </p>

      <div
        className="mb-7 flex flex-wrap justify-center gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
            className={clsx(
              "rounded-full border px-4 py-2 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 sm:text-sm",
              activeFilter === filter
                ? "border-gray-900 bg-gray-900 text-white dark:border-white dark:bg-white dark:text-gray-900"
                : "border-black/10 bg-white/70 text-gray-600 hover:border-black/20 hover:text-gray-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/60 dark:hover:text-white",
            )}
          >
            {filter === "All" ? "All projects" : filter}
          </button>
        ))}
      </div>

      <p
        className="mb-4 text-center text-xs text-gray-500 dark:text-white/45"
        aria-live="polite"
      >
        Showing {visibleProjects.length}{" "}
        {visibleProjects.length === 1 ? "project" : "projects"}
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
        {visibleProjects.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
