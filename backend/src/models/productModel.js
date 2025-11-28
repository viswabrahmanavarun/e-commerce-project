import mongoose from "mongoose";

const productSchema = mongoose.Schema(
  {
    _id: { type: String, required: true }, // custom ID
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    brand: { type: String },
    countInStock: { type: Number, default: 0 },
    image: { type: String },
  },
  { timestamps: true, _id: false } // disable automatic ObjectId
);

const Product = mongoose.model("Product", productSchema);

export default Product;
