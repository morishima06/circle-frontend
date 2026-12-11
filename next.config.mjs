/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "5001",
        pathname: "/rails/active_storage/**",
      },
      {
        protocol: "https",
        hostname: "api.circle-shop.party",
        pathname: "/rails/active_storage/**",
      },
    ],
  },
};

export default nextConfig;
