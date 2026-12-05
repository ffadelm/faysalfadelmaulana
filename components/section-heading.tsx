import React from "react";

type SectionHeadingProps = {
  children: React.ReactNode;
  id?: string;
};

export default function SectionHeading({ children, id }: SectionHeadingProps) {
  return (
    <h2 id={id} className="mb-8 text-center text-2xl font-semibold capitalize tracking-tight text-gray-900 dark:text-white sm:text-3xl">
      {children}
    </h2>
  );
}
