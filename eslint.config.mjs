
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // Ignore generated files and build artifacts
  {
    ignores: [
      "**/node_modules/**",
      "**/.next/**",
      "**/out/**",
      "**/build/**",
      "**/coverage/**",
      "**/.vercel/**",
      "next-env.d.ts",
    ],
  },

  // Keep existing Next.js rules
  ...compat.extends(
    "next/core-web-vitals",
    "next/typescript"
  ),
];

export default eslintConfig;
