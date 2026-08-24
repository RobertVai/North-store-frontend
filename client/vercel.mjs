const backendUrlValue = process.env.RAILWAY_BACKEND_URL;

if (!backendUrlValue) {
  throw new Error("RAILWAY_BACKEND_URL is required for Vercel rewrites.");
}

const backendUrl = new URL(backendUrlValue);

if (backendUrl.protocol !== "https:") {
  throw new Error("RAILWAY_BACKEND_URL must use HTTPS.");
}

if (backendUrl.username || backendUrl.password) {
  throw new Error("RAILWAY_BACKEND_URL must not contain credentials.");
}

if (backendUrl.pathname !== "/" || backendUrl.search || backendUrl.hash) {
  throw new Error("RAILWAY_BACKEND_URL must contain only the backend origin.");
}

export const config = {
  framework: "vite",
  buildCommand: "npm run build",
  outputDirectory: "dist",
  rewrites: [
    {
      source: "/api/:path*",
      destination: `${backendUrl.origin}/api/:path*`,
    },
    {
      source: "/(.*)",
      destination: "/index.html",
    },
  ],
};
