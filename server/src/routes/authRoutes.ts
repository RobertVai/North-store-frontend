import { Router } from "express";

import {
  getCurrentUser,
  login,
  logout,
  register,
} from "../controllers/authController.js";

import { requireAuth } from "../middleware/authMiddleware.js";

const authRouter = Router();

authRouter.post("/register", register);

authRouter.post("/login", login);

authRouter.get("/me", requireAuth, getCurrentUser);

authRouter.post("/logout", logout);

export default authRouter;
