/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

const nextConfig = {
  output: 'export',
  // Writes about/index.html, so /about and /about/ both open on GitHub Pages
  trailingSlash: true,
  // Each release deletes the previous stylesheet, but browsers keep the HTML for 10 minutes
  // (phones longer, in an open tab). With the styles inside the HTML, an old page still works.
  experimental: {
    inlineCss: true,
  },
  images: {
    unoptimized: true,
  },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
}

export default nextConfig
