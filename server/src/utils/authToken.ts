import { jwtVerify, SignJWT } from "jose";

import { env } from "../config/env.js";

const secret = new TextEncoder().encode(env.jwtSecret);

export const createAuthToken = async (userId: string) => {
  return new SignJWT({})
    .setProtectedHeader({
      alg: "HS256",
    })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
};

export const getUserIdFromToken = async (token: string) => {
  const { payload } = await jwtVerify(token, secret, {
    algorithms: ["HS256"],
  });

  if (!payload.sub) {
    throw new Error("Token subject is missing.");
  }

  return payload.sub;
};
