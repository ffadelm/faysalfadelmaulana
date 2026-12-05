"use server";

import React from "react";
import { headers } from "next/headers";
import { Resend } from "resend";
import { getErrorMessage } from "@/lib/utils";
import ContactFormEmail from "@/email/contact-form-email";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

// Best-effort per-process limiter. Use a shared store (e.g. Redis/Upstash) for
// reliable enforcement across multiple serverless instances in production.
const submissions = new Map<string, number[]>();

function isRateLimited(identifier: string, now = Date.now()) {
  // Periodically discard expired identifiers so this lightweight map stays bounded.
  if (submissions.size > 1000) {
    for (const [key, timestamps] of submissions.entries()) {
      const active = timestamps.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);
      if (active.length === 0) submissions.delete(key);
      else submissions.set(key, active);
    }
  }

  const recent = (submissions.get(identifier) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX) {
    submissions.set(identifier, recent);
    return true;
  }

  recent.push(now);
  submissions.set(identifier, recent);
  return false;
}

export const sendEmail = async (formData: FormData) => {
  const honeypot = formData.get("companyWebsite");
  if (typeof honeypot === "string" && honeypot.trim().length > 0) {
    // Return the same success shape to avoid teaching bots how the trap works.
    return { success: true };
  }

  const rawSenderEmail = formData.get("senderEmail");
  const rawMessage = formData.get("message");

  if (typeof rawSenderEmail !== "string") {
    return { error: "Please enter a valid email address." };
  }
  const senderEmail = rawSenderEmail.trim();
  if (!senderEmail || senderEmail.length > 254 || !EMAIL_PATTERN.test(senderEmail)) {
    return { error: "Please enter a valid email address." };
  }

  if (typeof rawMessage !== "string") {
    return { error: "Please enter a message." };
  }
  const message = rawMessage.trim();
  if (!message || message.length > 5000) {
    return { error: "Your message must contain between 1 and 5,000 characters." };
  }

  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown-client";

  if (isRateLimited(clientIp)) {
    return { error: "Too many messages have been sent. Please try again later." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { error: "The contact form is temporarily unavailable. Please email me directly." };
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "ffadelm0107@gmail.com",
      subject: "New message from your portfolio",
      replyTo: senderEmail,
      react: React.createElement(ContactFormEmail, { message, senderEmail }),
    });

    if (error) {
      return { error: "The message could not be sent. Please try again or email me directly." };
    }

    return { success: true, id: data?.id };
  } catch (error: unknown) {
    // Log details on the server; keep the public response helpful and generic.
    console.error("Contact form email error:", getErrorMessage(error));
    return { error: "The message could not be sent. Please try again or email me directly." };
  }
};
