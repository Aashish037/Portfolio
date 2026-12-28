/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Pages and resume files from the previous site, so old links keep working.
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/experience", destination: "/#experience", permanent: true },
      { source: "/projects/:id*", destination: "/#work", permanent: true },
      { source: "/skills", destination: "/#skills", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      {
        source: "/documents/:file*",
        destination: "/resume.pdf",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
