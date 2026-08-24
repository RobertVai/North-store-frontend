import type { CookieOptions, Response } from "express";

import { env } from "../config/env.js";

export const AUTH_COOKIE_NAME = "north_session";

const sevenDays = 7 * 24 * 60 * 60 * 1000;

const cookieOptions: CookieOptions = {
  httpOnly: true,

  secure: env.isProduction,

  sameSite: "lax",

  path: "/api",

  priority: "high",
};

export const setAuthCookie = (response: Response, token: string) => {
  response.cookie(AUTH_COOKIE_NAME, token, {
    ...cookieOptions,
    maxAge: sevenDays,
  });
};

export const clearAuthCookie = (response: Response) => {
  response.clearCookie(AUTH_COOKIE_NAME, cookieOptions);
};
