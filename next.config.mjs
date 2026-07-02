/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["172.20.10.2"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [63, 75, 80, 90, 100],
    // Plafond à 2048 : on retire 3840 (inutile sauf 4K, très lourd). Le hero plein
    // cadre en profite le plus. Retirer aussi 1920 si on veut plus léger encore.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
  },
};

export default nextConfig;
