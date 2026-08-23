import "dotenv/config";

const port = Number(process.env.PORT ?? 3000);

const databaseUrl = process.env.DATABASE_URL;

const jwtSecret = process.env.JWT_SECRET;

if (Number.isNaN(port)) {
  throw new Error("PORT must be a valid number.");
}

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required.");
}

if (!jwtSecret) {
  throw new Error("JWT_SECRET is required.");
}

if (jwtSecret.length < 32) {
  throw new Error("JWT_SECRET must contain at least 32 characters.");
}

export const env = {
  port,
  databaseUrl,
  jwtSecret,

  clientUrl: process.env.CLIENT_URL ?? "http://localhost:5173",

  nodeEnv: process.env.NODE_ENV ?? "development",
} as const;
