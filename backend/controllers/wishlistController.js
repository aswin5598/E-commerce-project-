const Wishlist = require("../models/Wishlist");
const Product = require("../models/Product");

// ==============================
// ADD PRODUCT TO WISHLIST
// ==============================

exports.addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "productId is required" });
    }

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    let wishlist = await Wishlist.findOne({ user: req.user._id });

    if (!wishlist) {
      wishlist = new Wishlist({
        user: req.user._id,
        products: [productId],
      });
    } else {
      // Check if product already exists in wishlist
      if (wishlist.products.includes(productId)) {
        return res.status(400).json({ message: "Product already in wishlist" });
      }
      wishlist.products.push(productId);
    }

    await wishlist.save();
    return res.json({ message: "Added to wishlist", wishlist });
  } catch (error) {
    console.error("addToWishlist error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ==============================
// GET USER WISHLIST
// ==============================
exports.getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id }).populate(
      "products",
      "name price images stock"
    );

    if (!wishlist) return res.json({ products: [] });

    return res.json(wishlist);
  } catch (err) {
    console.error("getWishlist error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ==============================
// REMOVE PRODUCT FROM WISHLIST
// ==============================
exports.removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;

    const wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) return res.status(404).json({ message: "Wishlist not found" });

    wishlist.products = wishlist.products.filter(
      (product) => product.toString() !== productId
    );

    await wishlist.save();

    const updatedWishlist = await Wishlist.findOne({ user: req.user._id }).populate(
      "products",
      "name price images stock"
    );

    return res.json({ message: "Removed from wishlist", wishlist: updatedWishlist });
  } catch (err) {
    console.error("removeFromWishlist error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};

// ==============================
// CLEAR WISHLIST
// ==============================
exports.clearWishlist = async (req, res) => {
  try {
    await Wishlist.findOneAndDelete({ user: req.user._id });
    return res.json({ message: "Wishlist cleared" });
  } catch (err) {
    console.error("clearWishlist error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};