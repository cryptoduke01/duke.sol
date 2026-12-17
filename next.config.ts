import type { NextConfig } from "next";
import { redirects } from "./vercel.json";

// Static exports rely on the host for HTTP status codes.
const config: NextConfig = {
  output: process.env.NODE_ENV === "development" ? undefined : "export",
  devIndicators: false,
  ...(process.env.NODE_ENV === "development" && {
    rewrites: async () => [
      { source: "/resume.pdf", destination: "/preview/resume.pdf" },
    ],
    redirects: async () =>
      redirects.map((rule) => ({ ...rule, statusCode: 301 as const })),
  }),
};
export default config;
