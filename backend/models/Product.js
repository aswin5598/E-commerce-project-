// const mongoose = require("mongoose");

// const productSchema = new mongoose.Schema(
//   {
//     name: { type: String, required: true, trim: true },
//     description: { type: String, required: true },
//     price: { type: Number, required: true },
//     stock: { type: Number, required: true, min: 0 }, // allow zero
//     category: {
//       type: String,
//       required: true,
//       enum: ["Wallet", "Watch", "Glass"],
//     },
//     attributes: { type: Object, default: {} },
//     images: [{ type: String, required: true }],
//     isFeatured: { type: Boolean, default: false },
//     isNewArrival: { type: Boolean, default: false },
//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Product", productSchema);
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    stock: {
      type: Number,
      required: true,
      min: 0,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Wallet",
        "Watch",
        "Glass",
        "Earbuds",
        "Headphones",
        "Cap",
        "Shoes",
        "Shirt",
      ],
    },

    gender: {
      type: [String],
      enum: ["Men", "Women"],
      default: [],
    },

    attributes: {
      type: Map,
      of: String,
      default: {},
    },

    images: {
      type: [String],
      required: true,
      validate: [(val) => val.length > 0, "At least one image required"],
    },

    isFeatured: {
      type: Boolean,
      default: false,
    },

    isNewArrival: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);

