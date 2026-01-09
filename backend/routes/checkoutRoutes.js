const router = require("express").Router();
const { authMiddleware } = require("../middleware/authMiddleware");
const { createOrder, createPaymentIntent } = require("../controllers/checkoutController");

router.post("/create-payment-intent", authMiddleware, createPaymentIntent);
router.post("/place", authMiddleware, createOrder);

module.exports = router;
