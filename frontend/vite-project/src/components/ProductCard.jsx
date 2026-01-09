import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faEye, faShoppingCart } from "@fortawesome/free-solid-svg-icons";
import styles from "./productCard.module.css";

const ProductCard = ({ product, index = 0 }) => {
    const navigate = useNavigate();

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                delay: index * 0.1
            }
        }
    };

    const handleCardClick = () => {
        navigate(`/product/${product._id}`);
    };

    const handleQuickView = (e) => {
        e.stopPropagation();
        navigate(`/product/${product._id}`);
    };

    const handleAddToCart = (e) => {
        e.stopPropagation();
        // Add to cart logic here
        console.log("Add to cart:", product._id);
    };

    const handleAddToWishlist = (e) => {
        e.stopPropagation();
        // Add to wishlist logic here
        console.log("Add to wishlist:", product._id);
    };

    return (
        <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
        >
            <Card
                className={styles.productCard}
                onClick={handleCardClick}
            >
                <div className={styles.imageWrapper}>
                    <motion.div
                        className={styles.imageContainer}
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card.Img
                            variant="top"
                            src={product.images?.[0] || "/placeholder.jpg"}
                            className={styles.productImg}
                            alt={product.name}
                        />

                        {/* Overlay with action buttons */}
                        <motion.div
                            className={styles.overlay}
                            initial={{ opacity: 0 }}
                            whileHover={{ opacity: 1 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className={styles.actionButtons}>
                                <motion.button
                                    className={`${styles.actionBtn} ${styles.quickViewBtn}`}
                                    onClick={handleQuickView}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <FontAwesomeIcon icon={faEye} />
                                </motion.button>

                                <motion.button
                                    className={`${styles.actionBtn} ${styles.wishlistBtn}`}
                                    onClick={handleAddToWishlist}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <FontAwesomeIcon icon={faHeart} />
                                </motion.button>

                                <motion.button
                                    className={`${styles.actionBtn} ${styles.cartBtn}`}
                                    onClick={handleAddToCart}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <FontAwesomeIcon icon={faShoppingCart} />
                                </motion.button>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Product badges */}
                    <div className={styles.badges}>
                        {product.isNew && (
                            <span className={`${styles.badge} ${styles.newBadge}`}>New</span>
                        )}
                        {product.discount && (
                            <span className={`${styles.badge} ${styles.discountBadge}`}>
                                -{product.discount}%
                            </span>
                        )}
                    </div>
                </div>

                <Card.Body className={styles.cardBody}>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.3 }}
                    >
                        <Card.Title className={styles.productTitle}>
                            {product.name}
                        </Card.Title>

                        <div className={styles.priceSection}>
                            <Card.Text className={styles.productPrice}>
                                ₹{product.price}
                            </Card.Text>
                            {product.originalPrice && product.originalPrice > product.price && (
                                <Card.Text className={styles.originalPrice}>
                                    ₹{product.originalPrice}
                                </Card.Text>
                            )}
                        </div>

                        {/* Rating placeholder */}
                        <div className={styles.rating}>
                            <div className={styles.stars}>
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className={styles.star}>
                                        {i < (product.rating || 4) ? "★" : "☆"}
                                    </span>
                                ))}
                            </div>
                            <span className={styles.reviewCount}>
                                ({product.reviews || 0})
                            </span>
                        </div>
                    </motion.div>
                </Card.Body>

                {/* Hover border effect */}
                <motion.div
                    className={styles.hoverBorder}
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    transition={{ duration: 0.3 }}
                />
            </Card>
        </motion.div>
    );
};

export default ProductCard;
