"use client";

import { useRef } from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { sendEmail } from "@/actions/sendEmail";
import SubmitBtn from "./submit-btn";
import toast from "react-hot-toast";

export default function Contact() {
  const { ref } = useSectionInView("Contact");
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <motion.section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      className="section-container mb-20 w-full max-w-[40rem] scroll-mt-28 text-center sm:mb-28"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      viewport={{ once: true, amount: 0.15 }}
    >
      <SectionHeading id="contact-heading">Let&apos;s connect</SectionHeading>
      <p className="mx-auto max-w-2xl text-sm leading-7 text-gray-600 dark:text-white/65 sm:text-base">
        Have a project, research collaboration, or an interesting opportunity?
        Reach me at{" "}
        <a
          className="font-medium text-gray-900 underline underline-offset-4 dark:text-white"
          href="mailto:ffadelm0107@gmail.com"
        >
          ffadelm0107@gmail.com
        </a>{" "}
        or send a message using the form below.
      </p>

      <form
        ref={formRef}
        className="mt-8 flex flex-col gap-3 text-left"
        action={async (formData) => {
          const result = await sendEmail(formData);

          if (result?.error) {
            toast.error(result.error);
            return;
          }

          formRef.current?.reset();
          toast.success("Your message has been sent. Thank you!");
        }}
      >
        <label className="sr-only" htmlFor="senderEmail">
          Your email address
        </label>
        <input
          id="senderEmail"
          className="min-h-14 rounded-xl border border-black/10 bg-white/80 px-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-200 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/25 dark:focus:ring-white/10"
          name="senderEmail"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          maxLength={254}
          placeholder="Your email address"
        />
        <label className="sr-only" htmlFor="message">
          Your message
        </label>
        <textarea
          id="message"
          className="min-h-48 resize-y rounded-xl border border-black/10 bg-white/80 p-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-gray-400 focus:ring-2 focus:ring-gray-200 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/25 dark:focus:ring-white/10"
          name="message"
          placeholder="Tell me a little about your message..."
          required
          maxLength={5000}
        />

        {/* Honeypot: normal visitors should never see or fill this field. */}
        <div
          className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
          aria-hidden="true"
        >
          <label htmlFor="companyWebsite">Leave this field empty</label>
          <input
            id="companyWebsite"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-left text-xs leading-5 text-gray-500 dark:text-white/45">
            Your email is only used to reply to your message.
          </p>
          <SubmitBtn />
        </div>
      </form>
    </motion.section>
  );
}
