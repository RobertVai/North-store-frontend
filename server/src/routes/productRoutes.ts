import { Router } from "express";
import {
  getAllProducts,
  getProduct,
} from "../controllers/productController.js";

const productRouter = Router();

productRouter.get("/", getAllProducts);

productRouter.get("/:slug", getProduct);

export default productRouter;
