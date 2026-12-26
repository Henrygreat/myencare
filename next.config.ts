import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/login",
        destination: "https://app.myencare.com/login",
        permanent: false,
      },
      {
        source: "/signin",
        destination: "https://app.myencare.com/login",
        permanent: false,
      },
      {
        source: "/apply",
        destination: "https://app.myencare.com/apply",
        permanent: false,
      },
      {
        source: "/register",
        destination: "https://app.myencare.com/apply",
        permanent: false,
      },
      {
        source: "/signup",
        destination: "https://app.myencare.com/apply",
        permanent: false,
      },
      {
        source: "/dashboard",
        destination: "https://app.myencare.com/dashboard",
        permanent: false,
      },
      {
        source: "/rota",
        destination: "https://app.myencare.com/rota",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ...(process.env.NODE_ENV === "production"
            ? [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=63072000; includeSubDomains; preload",
                },
              ]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;
