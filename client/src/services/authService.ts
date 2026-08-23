import type { AuthResponse, AuthUser, LogoutResponse } from "../types/auth";

import type { LoginFormData, RegisterFormData } from "../schemas/authSchema";

import { ApiError, apiClient } from "./apiClient";

export const registerUser = async (
  data: RegisterFormData,
): Promise<AuthUser> => {
  const response = await apiClient<AuthResponse>("/auth/register", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password,
    }),
  });

  return response.data.user;
};

export const loginUser = async (data: LoginFormData): Promise<AuthUser> => {
  const response = await apiClient<AuthResponse>("/auth/login", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(data),
  });

  return response.data.user;
};

export const getCurrentUser = async (): Promise<AuthUser | null> => {
  try {
    const response = await apiClient<AuthResponse>("/auth/me");

    return response.data.user;
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return null;
    }

    throw error;
  }
};

export const logoutUser = async (): Promise<void> => {
  await apiClient<LogoutResponse>("/auth/logout", {
    method: "POST",
  });
};
