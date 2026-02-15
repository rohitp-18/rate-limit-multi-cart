import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { addProduct } from "../controllers/productController.js";



const router = Router()

router.post("/create", auth, addProduct);

export default router