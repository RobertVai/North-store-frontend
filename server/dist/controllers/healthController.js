export const getHealth = (_request, response) => {
    response.status(200).json({
        status: "ok",
        service: "north-api",
        timestamp: new Date().toISOString(),
    });
};
//# sourceMappingURL=healthController.js.map