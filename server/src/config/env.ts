import "dotenv/config";

const validNodeEnvironments = ["development", "test", "production"] as const;

type NodeEnvironment = (typeof validNodeEnvironments)[number];

const port = Number(process.env.PORT ?? 3000);
const databaseUrl = process.env.DATABASE_URL;
const jwtSecret = process.env.JWT_SECRET;
const clientUrlValue = process.env.CLIENT_URL;
const nodeEnvValue = process.env.NODE_ENV ?? "development";

if (!Number.isInteger(port) || port <= 0 || port > 65_535) {
  throw new Error("PORT must be a valid port number.");
}

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required.");
}

const databaseProtocol = new URL(databaseUrl).protocol;

if (databaseProtocol !== "postgresql:" && databaseProtocol !== "postgres:") {
  throw new Error("DATABASE_URL must be a PostgreSQL connection URL.");
}

if (!jwtSecret) {
  throw new Error("JWT_SECRET is required.");
}

if (jwtSecret.length < 32) {
  throw new Error("JWT_SECRET must contain at least 32 characters.");
}

if (!clientUrlValue) {
  throw new Error("CLIENT_URL is required.");
}

if (!validNodeEnvironments.includes(nodeEnvValue as NodeEnvironment)) {
  throw new Error("NODE_ENV must be development, test, or production.");
}

const nodeEnv = nodeEnvValue as NodeEnvironment;
const clientUrl = new URL(clientUrlValue);

if (clientUrl.username || clientUrl.password) {
  throw new Error("CLIENT_URL must not contain credentials.");
}

if (clientUrl.pathname !== "/" || clientUrl.search || clientUrl.hash) {
  throw new Error("CLIENT_URL must contain only the frontend origin.");
}

if (nodeEnv === "production" && clientUrl.protocol !== "https:") {
  throw new Error("CLIENT_URL must use HTTPS in production.");
}

if (clientUrl.protocol !== "https:" && clientUrl.protocol !== "http:") {
  throw new Error("CLIENT_URL must be an HTTP(S) origin.");
}

export const env = {
  port,
  databaseUrl,
  jwtSecret,
  clientUrl: clientUrl.origin,
  nodeEnv,
  isProduction: nodeEnv === "production",
} as const;
