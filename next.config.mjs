/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["172.20.10.2"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [63, 75, 80, 90, 100],
  },
};

export default nextConfig;
