import type { RequestHandler } from "express";

type UserRole = "USER" | "ADMIN";

export const requireRole = (...allowedRoles: UserRole[]): RequestHandler => {
  return (request, response, next) => {
    if (!request.authUser) {
      response.status(401).json({
        error: {
          message: "Authentication required.",
        },
      });

      return;
    }

    if (!allowedRoles.includes(request.authUser.role)) {
      response.status(403).json({
        error: {
          message: "You do not have permission to perform this action.",
        },
      });

      return;
    }

    next();
  };
};
