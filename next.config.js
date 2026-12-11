/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/adil-portfolio",
  assetPrefix: "/adil-portfolio/",
  images: { unoptimized: true },
};
module.exports = nextConfig;
