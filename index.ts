import express, { type NextFunction, type Response, type Request } from "express"
import dotenv from "dotenv"

import userRouter from "./routers/userRouter.js"
import cartRouter from "./routers/cartRouter.js"
import productRouter from "./routers/productRouter.js"
import type ErrorHandler from "./utils/ErrorHandler.js";

import mongodb from "./config/mongodb.js"

dotenv.config();

mongodb()

const app = express();

app.use(express.json())

app.use("/api/v1/user", userRouter)
app.use("/api/v1/product", productRouter)
app.use("/api/v1/cart", cartRouter)

app.use(((err: ErrorHandler, req: Request, res: Response, next: NextFunction) => {
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message,
    stack: err.stack
  })
}))

app.listen(8000, () => console.log("server listening at 50000"))