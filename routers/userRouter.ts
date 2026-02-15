import express from "express"
import { loginController, registerController } from "../controllers/userController.js"


const router = express.Router()

router.post("/login", loginController)
router.post("/sign", registerController)

export default router