import "dotenv/config";
const port = Number(process.env.PORT ?? 3000);
const databaseUrl = process.env.DATABASE_URL;
if (Number.isNaN(port)) {
    throw new Error("PORT must be a valid number.");
}
if (!databaseUrl) {
    throw new Error("DATABASE_URL is required.");
}
export const env = {
    port,
    databaseUrl,
    clientUrl: process.env.CLIENT_URL ?? "http://localhost:5173",
    nodeEnv: process.env.NODE_ENV ?? "development",
};
//# sourceMappingURL=env.js.map