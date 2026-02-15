import mongoose from "mongoose";


const cartSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  products: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
        required: true
      },
      quantity: {
        type: Number,
        require: true
      },
      dateAdded: {
        type: Date,
      }
    }
  ],
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true
  }
}, { timestamps: true })

const Cart = mongoose.model("cart", cartSchema)

export default Cart