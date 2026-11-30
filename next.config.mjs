/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export: `npm run build` writes the whole site to ./out
  // (upload the contents of `out` to any static host: cPanel/Apache, Nginx, Netlify, etc.)
  output: "export",

  // /about -> /about/index.html, so pages work on plain static hosting without rewrites
  trailingSlash: true,

  images: {
    // next/image optimization needs a server, so images are pre-optimized by
    // scripts/optimize-images.mjs and served through this loader instead.
    loader: "custom",
    loaderFile: "./src/image-loader.js",
  },

  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;
