const staticExport = process.env.PORTFOLIO_STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const config = {
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  ...(staticExport && {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default config;
