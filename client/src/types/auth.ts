export type UserRole = "USER" | "ADMIN";

export type AuthUser = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  createdAt: string;
};

export type AuthResponse = {
  data: {
    user: AuthUser;
  };
};

export type LogoutResponse = {
  message: string;
};
