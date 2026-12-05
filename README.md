# Faysal Fadel Maulana — Personal Portfolio

Personal portfolio built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

## Requirements

- Node.js 20.9 or newer (an active LTS release is recommended).
- npm.

## Getting started

```bash
npm install
```

This project pins the patched Next.js 15.5.29 release and React 19.3.1. Run `npm install` once after extracting the archive so npm refreshes `package-lock.json` to match those updated versions. Then use `npm run lint` and `npm run build` to verify the local environment.

Create `.env.local` in the project root for the contact form:

```env
RESEND_API_KEY=your_resend_api_key
```

The portfolio pages can run without the Resend key, but the contact form needs a valid key to send messages. Keep `.env.local` private and never commit it.

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Useful scripts

```bash
npm run dev     # Local development
npm run lint    # ESLint checks
npm run build   # Production build
npm run start   # Run the production build
```

## Contact form security note

The contact form validates email and message input on the server, uses a honeypot field, and applies a best-effort in-memory request limit. The in-memory limit is not shared across serverless instances. Before relying on it in production, configure a durable rate-limit store such as Redis/Upstash or an equivalent platform-level protection.

## Environment variables

See `.env.example` for the required variable names. Do not put server secrets in variables prefixed with `NEXT_PUBLIC_`.
