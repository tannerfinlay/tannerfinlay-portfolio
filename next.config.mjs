/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/", destination: "/about", permanent: false }];
  },
};

export default nextConfig;
