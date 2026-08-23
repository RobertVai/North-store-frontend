import type { RequestHandler } from "express";

import { loginSchema, registerSchema } from "../schemas/authSchema.js";

import { loginUser, registerUser } from "../services/authService.js";

import { clearAuthCookie, setAuthCookie } from "../utils/authCookie.js";

import { createAuthToken } from "../utils/authToken.js";

export const register: RequestHandler = async (request, response) => {
  const result = registerSchema.safeParse(request.body);

  if (!result.success) {
    response.status(400).json({
      error: {
        message: "Invalid registration data.",

        details: result.error.flatten(),
      },
    });

    return;
  }

  const user = await registerUser(result.data);

  if (!user) {
    response.status(409).json({
      error: {
        message: "An account with this email already exists.",
      },
    });

    return;
  }

  const token = await createAuthToken(user.id);

  setAuthCookie(response, token);

  response.status(201).json({
    data: {
      user,
    },
  });
};

export const login: RequestHandler = async (request, response) => {
  const result = loginSchema.safeParse(request.body);

  if (!result.success) {
    response.status(400).json({
      error: {
        message: "Invalid login data.",

        details: result.error.flatten(),
      },
    });

    return;
  }

  const user = await loginUser(result.data);

  if (!user) {
    response.status(401).json({
      error: {
        message: "Invalid email or password.",
      },
    });

    return;
  }

  const token = await createAuthToken(user.id);

  setAuthCookie(response, token);

  response.status(200).json({
    data: {
      user,
    },
  });
};

export const getCurrentUser: RequestHandler = (request, response) => {
  response.status(200).json({
    data: {
      user: request.authUser,
    },
  });
};

export const logout: RequestHandler = (_request, response) => {
  clearAuthCookie(response);

  response.status(200).json({
    message: "Logged out successfully.",
  });
};
