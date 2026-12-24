import { fixupConfigRules } from "@eslint/compat";
import nextConfig from "eslint-config-next";

/** @type {import("eslint").Linter.Config[]} */
const config = [
    // Some plugins inside Next's config still call APIs that ESLint 10 removed.
    ...fixupConfigRules(nextConfig),
];

export default config;
