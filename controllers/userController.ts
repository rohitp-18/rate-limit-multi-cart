import expressAsyncHandler from "express-async-handler";
import ErrorHandler from "../utils/ErrorHandler.js";
import User from "../model/userModel.js";

import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


const loginController = expressAsyncHandler(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ErrorHandler("Fill the all required fields", 400))
  }

  const tempUser = await User.findOne({ email }).select("password")

  if (!tempUser || !tempUser.password) {
    return next(new ErrorHandler("Invalid email and password", 403))
  }

  const comparePassword = bcrypt.compare(password, tempUser.password);

  if (!comparePassword) {
    return next(new ErrorHandler("Invalid email and password", 403))
  }

  const expire: number = Number(process.env.JWT_EXPIRE_IN) || 2

  const token = jwt.sign(tempUser._id, process.env.JWT_SECRET || "", {
    expiresIn: expire * 24 * 60 * 60 * 60 * 1000
  })

  res.status(200).json({
    success: true,
    token,
    user: tempUser
  })
})


const registerController = expressAsyncHandler(async (req, res, next) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return next(new ErrorHandler("Fill the all required fields", 400))
  }

  const tempUser = await User.findOne({ email }).select("password")

  if (tempUser) {
    return next(new ErrorHandler("Email address already exists", 403))
  }

  const user = await User.create({ name, email, password })


  const expire: number = Number(process.env.JWT_EXPIRE_IN) || 2

  const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET || "", {
    expiresIn: "7d"
  })

  res.status(200).json({
    success: true,
    token,
    user
  })
})

export { loginController, registerController }