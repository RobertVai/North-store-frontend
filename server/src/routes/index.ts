import { Router } from "express";

import authRouter from "./authRoutes.js";
import categoryRouter from "./categoryRoutes.js";
import healthRouter from "./healthRoutes.js";
import orderRouter from "./orderRoutes.js";
import productRouter from "./productRoutes.js";

const apiRouter = Router();

apiRouter.use("/health", healthRouter);

apiRouter.use("/products", productRouter);

apiRouter.use("/categories", categoryRouter);

apiRouter.use("/auth", authRouter);

apiRouter.use("/orders", orderRouter);

export default apiRouter;
