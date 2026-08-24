import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";

import { env } from "./config/env.js";

import { errorHandler } from "./middleware/errorHandler.js";
import { notFoundHandler } from "./middleware/notFoundHandler.js";

import apiRouter from "./routes/index.js";

const app = express();

app.disable("x-powered-by");

if (env.isProduction) {
  app.set("trust proxy", 1);
}

app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  }),
);

app.use(
  express.json({
    limit: "100kb",
  }),
);

app.use(cookieParser());

app.get("/", (_request, response) => {
  response.status(200).json({
    status: "ok",
    service: "north-api",
    health: "/api/health",
  });
});

app.use("/api", apiRouter);

app.use(notFoundHandler);

app.use(errorHandler);

export default app;
