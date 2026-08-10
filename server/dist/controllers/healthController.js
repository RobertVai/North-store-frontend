import { prisma } from "../config/database.js";
export const getHealth = async (_request, response) => {
    await prisma.$queryRaw `SELECT 1`;
    response.status(200).json({
        status: "ok",
        service: "north-api",
        database: "connected",
        timestamp: new Date().toISOString(),
    });
};
//# sourceMappingURL=healthController.js.map