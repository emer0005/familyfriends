/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
        pathname: "/dog-api-uploads-prod/originals/**",
      },
      {
        protocol: "https",
        hostname: "cdn4.thedogapi.com",
        pathname: "/optimized/**",
      },
    ],
  },
};

export default nextConfig;
