import expressAsyncHandler from "express-async-handler";
import ErrorHandler from "../utils/ErrorHandler.js";
import Product from "../model/productModel.js";

const addProduct = expressAsyncHandler(async (req, res, next) => {
  const { name, price, desc } = req.body;

  if (!name || !price || !desc) {
    return next(new ErrorHandler("Please fill all required fields", 400));
  }

  const product = await Product.create({ name, price, desc })

  if (!product) {
    return next(new ErrorHandler("Internal Error", 400))
  }

  res.status(200).json({
    success: true,
    product
  })
})

export { addProduct }