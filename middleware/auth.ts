import type { Request } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken"
import expressAsyncHandler from "express-async-handler";
import ErrorHandler from "../utils/ErrorHandler.js";
import User from "../model/userModel.js";

declare global {
  namespace Express {
    interface Request {
      user?: any
    }
  }
}

const auth = expressAsyncHandler(async (req: Request, res, next) => {
  const header = req.headers.authorization;

  if (!header) {
    return next(new ErrorHandler("Unauthorized", 401));
  }

  const token = header.split(" ")[1];

  if (!token) {
    return next(new ErrorHandler("Unauthorized", 401));
  }

  const id = jwt.verify(token, process.env.JWT_SECRET || "") as JwtPayload

  if (!id || !id._id) {
    return next(new ErrorHandler("Unauthorized", 401));
  }

  const user = await User.findById(id._id);

  req.user = user;

  next();
})

export { auth }