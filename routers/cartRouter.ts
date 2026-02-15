import { Router } from "express";
import { auth } from "../middleware/auth.js";
import rateLimit from "../middleware/ratelimit.js";
import { addToCartControler } from "../controllers/cardController.js";


const router = Router()

router.post("/new", auth, rateLimit, addToCartControler)

export default router