const railwayBackendUrl = process.env.RAILWAY_BACKEND_URL?.replace(/\/+$/, "");

if (!railwayBackendUrl) {
  throw new Error("RAILWAY_BACKEND_URL is required for production deployment.");
}

export const config = {
  rewrites: [
    {
      source: "/api/:path*",
      destination: `${railwayBackendUrl}/api/:path*`,
    },
    {
      source: "/(.*)",
      destination: "/index.html",
    },
  ],
};
