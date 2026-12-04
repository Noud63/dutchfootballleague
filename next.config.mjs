/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "crests.football-data.org",
        port: "",
        pathname: "**",
      },
      {
        protocol: 'https',
        hostname: 'webp.vp.cdn.pxr.nl',
        port: '',
        pathname: '**'
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        port: '',
        pathname: '**'
      },
    ]
  }
}

export default nextConfig;
