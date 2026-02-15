import expressAsyncHandler from "express-async-handler";
import ErrorHandler from "../utils/ErrorHandler.js";
import Cart from "../model/cartModel.js";


const addToCartControler = expressAsyncHandler(async (req, res, next) => {
  const { name, product } = req.body;

  if (!name || !product) {
    return next(new ErrorHandler("Please fill all required fields", 404));
  }

  let cart = await Cart.findOne({ name, user: req.user._id })

  interface prod {
    productId: string,
    quantity: number,
  }

  if (cart && cart.products.length > 1) {
    let index = -1;
    cart.products.forEach((p, i) => {
      if (p.productId === product.productId) {
        index = i;
      }
      console.log(p.productId, product.productId, p.productId === product.productId, index)
    })
    if (index === -1) {
      cart.products.push(product);
    }

    if (index !== -1 && cart.products[index]) {
      cart.products[index] = { ...product, dateAdded: new Date(Date.now()) }
    }

    await cart.save()
  }
  else {
    cart = await Cart.create({ name, user: req.user._id, products: [{ ...product, dateAdded: new Date(Date.now()) }] })
  }


  res.status(200).json({
    success: true,
    cart
  })
})

export { addToCartControler }