import { compare, hash } from "bcryptjs";

import type { Prisma } from "../generated/prisma/client.js";

import { prisma } from "../config/database.js";

import type { LoginInput, RegisterInput } from "../schemas/authSchema.js";

const authUserSelect = {
  id: true,
  firstName: true,
  lastName: true,
  email: true,
  role: true,
  createdAt: true,
} satisfies Prisma.UserSelect;

export type AuthUser = Prisma.UserGetPayload<{
  select: typeof authUserSelect;
}>;

const normalizeEmail = (email: string) => {
  return email.trim().toLowerCase();
};

export const registerUser = async (
  input: RegisterInput,
): Promise<AuthUser | null> => {
  const email = normalizeEmail(input.email);

  const existingUser = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (existingUser) {
    return null;
  }

  const passwordHash = await hash(input.password, 12);

  return prisma.user.create({
    data: {
      firstName: input.firstName,
      lastName: input.lastName,
      email,
      passwordHash,
    },

    select: authUserSelect,
  });
};

export const loginUser = async (
  input: LoginInput,
): Promise<AuthUser | null> => {
  const email = normalizeEmail(input.email);

  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    return null;
  }

  const passwordMatches = await compare(input.password, user.passwordHash);

  if (!passwordMatches) {
    return null;
  }

  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
};

export const getAuthUserById = async (
  userId: string,
): Promise<AuthUser | null> => {
  return prisma.user.findUnique({
    where: {
      id: userId,
    },

    select: authUserSelect,
  });
};
