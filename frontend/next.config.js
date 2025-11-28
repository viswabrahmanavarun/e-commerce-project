/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    config.cache = false; // disables persistent cache
    return config;
  },
};

module.exports = nextConfig;
