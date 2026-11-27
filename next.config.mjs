/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: "/projects/:slug", destination: "/work/:slug", permanent: true }];
  },
};

export default nextConfig;
