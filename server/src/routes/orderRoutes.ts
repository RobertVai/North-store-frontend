import { Router } from "express";
import {
  createOrderController,
  getOrderController,
  getOrdersController,
} from "../controllers/orderController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const orderRoutes = Router();

orderRoutes.use(requireAuth);

orderRoutes.get("/", getOrdersController);

orderRoutes.get("/:orderId", getOrderController);

orderRoutes.post("/", createOrderController);

export default orderRoutes;
