import type { RequestHandler } from "express";

import { getAuthUserById } from "../services/authService.js";

import { AUTH_COOKIE_NAME, clearAuthCookie } from "../utils/authCookie.js";

import { getUserIdFromToken } from "../utils/authToken.js";

export const requireAuth: RequestHandler = async (request, response, next) => {
  const token = request.cookies?.[AUTH_COOKIE_NAME];

  if (typeof token !== "string" || !token) {
    response.status(401).json({
      error: {
        message: "Authentication required.",
      },
    });

    return;
  }

  try {
    const userId = await getUserIdFromToken(token);

    const user = await getAuthUserById(userId);

    if (!user) {
      clearAuthCookie(response);

      response.status(401).json({
        error: {
          message: "Authentication required.",
        },
      });

      return;
    }

    request.authUser = user;

    next();
  } catch {
    clearAuthCookie(response);

    response.status(401).json({
      error: {
        message: "Authentication required.",
      },
    });
  }
};
