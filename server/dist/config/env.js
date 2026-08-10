import "dotenv/config";
const port = Number(process.env.PORT ?? 3000);
if (Number.isNaN(port)) {
    throw new Error("PORT must be a valid number.");
}
export const env = {
    port,
    clientUrl: process.env.CLIENT_URL ?? "http://localhost:5173",
    nodeEnv: process.env.NODE_ENV ?? "development",
};
//# sourceMappingURL=env.js.map