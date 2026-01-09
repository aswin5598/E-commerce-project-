import { useContext, useState } from "react";
import { CartContext } from "../../../context/CartContext";
import api from "../../../services/api/axios";
import { useNavigate } from "react-router-dom";
import { Row, Col, Card, Form, Button, Image } from "react-bootstrap";
import styles from "./checkoutPage.module.css";
import { toast } from "react-toastify";
import PaymentForm from "../../../components/PaymentForm";

const CheckoutPage = () => {
    const navigate = useNavigate();
    const { cart, setCart } = useContext(CartContext);

    const [shippingAddress, setShippingAddress] = useState({
        phone: "",
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: "India",
    });

    // ==========================
    // VALIDATE FORM
    // ==========================
    const validateForm = () => {
        const { phone, street, city, state, zipCode, country } = shippingAddress;

        if (!phone.trim()) return "Phone number is required";
        if (!/^\d{10}$/.test(phone)) return "Phone number must be 10 digits";
        if (!street.trim()) return "Street address is required";
        if (!city.trim()) return "City is required";
        if (!state.trim()) return "State is required";
        if (!zipCode.trim()) return "Zip code is required";
        if (!/^\d{5,6}$/.test(zipCode)) return "Enter valid zip code";
        if (!country.trim()) return "Country is required";

        return null;
    };

    // ==========================
    // TOTAL AMOUNT (SAFE)
    // ==========================
    const totalAmount = cart.reduce((sum, item) => {
        if (!item || !item.product) return sum;
        return sum + item.product.price * item.quantity;
    }, 0);

    // ==========================
    // CLEAR CART
    // ==========================
    const clearCart = async () => {
        try {
            await api.delete("/cart/clear");
            setCart([]);
        } catch (err) {
            console.log("Clear cart error:", err);
        }
    };

    // ==========================
    // PAYMENT SUCCESS HANDLER
    // ==========================
    const handlePaymentSuccess = async () => {
        try {
            toast.success("Order placed successfully!");
            await clearCart();
            navigate("/order-success");
        } catch (err) {
            console.log("Error after payment:", err);
            toast.error("Order placed but cart clearing failed");
            navigate("/order-success");
        }
    };

    return (
        <div className={`${styles.checkoutContainer} mt-4 pt-5`}>
            <Row>
                {/* ================= LEFT: SHIPPING FORM ================= */}
                <Col md={7} className="mb-4">
                    <h3 className={styles.sectionTitle}>Shipping Address</h3>

                    <Card className={styles.formCard}>
                        <Form>
                            {["phone", "street"].map((field) => (
                                <Form.Group className="mb-3" key={field}>
                                    <Form.Label>
                                        {field.charAt(0).toUpperCase() + field.slice(1)}
                                    </Form.Label>
                                    <Form.Control
                                        className={styles.input}
                                        type="text"
                                        value={shippingAddress[field]}
                                        onChange={(e) =>
                                            setShippingAddress({
                                                ...shippingAddress,
                                                [field]: e.target.value,
                                            })
                                        }
                                    />
                                </Form.Group>
                            ))}

                            <Row>
                                {["city", "state"].map((field) => (
                                    <Col md={6} key={field}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>
                                                {field.charAt(0).toUpperCase() + field.slice(1)}
                                            </Form.Label>
                                            <Form.Control
                                                className={styles.input}
                                                type="text"
                                                value={shippingAddress[field]}
                                                onChange={(e) =>
                                                    setShippingAddress({
                                                        ...shippingAddress,
                                                        [field]: e.target.value,
                                                    })
                                                }
                                            />
                                        </Form.Group>
                                    </Col>
                                ))}
                            </Row>

                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Zip Code</Form.Label>
                                        <Form.Control
                                            className={styles.input}
                                            type="text"
                                            value={shippingAddress.zipCode}
                                            onChange={(e) =>
                                                setShippingAddress({
                                                    ...shippingAddress,
                                                    zipCode: e.target.value,
                                                })
                                            }
                                        />
                                    </Form.Group>
                                </Col>

                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Country</Form.Label>
                                        <Form.Control
                                            className={styles.input}
                                            type="text"
                                            value={shippingAddress.country}
                                            onChange={(e) =>
                                                setShippingAddress({
                                                    ...shippingAddress,
                                                    country: e.target.value,
                                                })
                                            }
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>
                        </Form>
                    </Card>
                </Col>

                {/* ================= RIGHT: ORDER SUMMARY ================= */}
                <Col md={5}>
                    <h3 className={styles.sectionTitle}>Order Summary</h3>

                    <Card className={styles.summaryCard}>
                        {cart.length === 0 && (
                            <p className="text-center text-muted">
                                Your cart is empty
                            </p>
                        )}

                        {cart.map(
                            (item, index) =>
                                item?.product && (
                                    <div key={index} className={styles.orderItem}>
                                        <Image
                                            src={item.product.images?.[0]}
                                            className={styles.itemImg}
                                        />
                                        <div>
                                            <p className={styles.itemName}>
                                                {item.product.name}
                                            </p>
                                            <p className={styles.itemQty}>
                                                Qty: {item.quantity}
                                            </p>
                                            <p className={styles.itemPrice}>
                                                ₹ {item.product.price * item.quantity}
                                            </p>
                                        </div>
                                    </div>
                                )
                        )}

                        <h4 className={styles.totalText}>
                            Total: ₹ {totalAmount}
                        </h4>

                        {cart.length > 0 && (
                            <div className="mt-3">
                                <h5>Payment Information</h5>
                                <PaymentForm
                                    amount={Math.round(totalAmount * 100)} // Convert to cents
                                    onSuccess={handlePaymentSuccess}
                                    shippingAddress={shippingAddress}
                                />
                            </div>
                        )}
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default CheckoutPage;
