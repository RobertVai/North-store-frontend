import type { CookieOptions, Response } from "express";

import { env } from "../config/env.js";

export const AUTH_COOKIE_NAME = "north_session";

const sevenDays = 7 * 24 * 60 * 60 * 1000;

const cookieOptions: CookieOptions = {
  httpOnly: true,

  secure: env.nodeEnv === "production",

  sameSite: env.nodeEnv === "production" ? "none" : "lax",

  path: "/",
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
