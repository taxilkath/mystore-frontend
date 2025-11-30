const checkEnvVariables = require("./check-env-variables")

checkEnvVariables()

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  reactStrictMode: true,
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "medusa-public-images.s3.eu-west-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "medusa-server-testing.s3.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "medusa-server-testing.s3.us-east-1.amazonaws.com",
      },
      // External image domains used in the application
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https", 
        hostname: "www.vapeshop.co.uk",
      },
      {
        protocol: "https",
        hostname: "www.vapehub.co.uk",
      },
      {
        protocol: "https",
        hostname: "hayativapor.com",
      },
      {
        protocol: "https",
        hostname: "www.justvape365.co.uk",
      },
      {
        protocol: "https",
        hostname: "www.legionofvapers.com",
      },
    ],
  },
}

module.exports = nextConfig
