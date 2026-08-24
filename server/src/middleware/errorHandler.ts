import type { ErrorRequestHandler } from "express";
import { env } from "../config/env.js";

export const errorHandler: ErrorRequestHandler = (
  error,
  _request,
  response,
  _next,
) => {
  if (env.isProduction) {
    const errorName = error instanceof Error ? error.name : "UnknownError";

    console.error(`Unhandled request error: ${errorName}.`);
  } else {
    console.error(error);
  }

  response.status(500).json({
    error: {
      message: "Internal server error.",
    },
  });
};
