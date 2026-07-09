/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  allowedDevOrigins: ["172.20.10.2", "192.168.0.64"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [63, 75, 80, 90, 100],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
  },
};

export default nextConfig;
