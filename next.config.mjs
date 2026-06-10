/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Old section URLs: practice became Solo Play; the archive was retired.
      { source: "/practice", destination: "/solo", permanent: true },
      { source: "/archive", destination: "/", permanent: true },
      { source: "/archive/:date", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
