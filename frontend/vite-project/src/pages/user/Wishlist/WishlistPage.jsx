import { useContext, useEffect } from "react";
import { WishlistContext } from "../../../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import WishlistCard from "./WishlistCard";
import { Card, Button, Container } from "react-bootstrap";
import styles from "./wishlistPage.module.css";
import { removeFromWishlist } from "../../../services/api/wishlist.service.js";
import { addToCart } from "../../../services/api/cart.service.js";
import { CartContext } from "../../../context/CartContext";
import { toast } from "react-toastify";

const WishlistPage = () => {
  const navigate = useNavigate();
  const { wishlist, loadWishlist, setWishlist } = useContext(WishlistContext);
  const { setCart } = useContext(CartContext);

  useEffect(() => {
    loadWishlist();
  }, []);

  const removeItem = async (productId) => {
    try {
      const res = await removeFromWishlist(productId);
      setWishlist(res.data.wishlist.products || []);
      toast.success("Removed from wishlist");
    } catch {
      toast.error("Something went wrong!");
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      const res = await addToCart(productId, 1);
      setCart(res.data.cart.items || []);
      toast.success("Added to cart");
    } catch {
      toast.error("Something went wrong!");
    }
  };

  return (
    <Container className={styles.wishlistContainer}>
      {/* HEADER */}
      <div className={styles.header}>
        <h2 className={styles.wishlistTitle}>Your Wishlist</h2>
        <span className={styles.count}>{wishlist.length} items</span>
      </div>

      {/* EMPTY STATE */}
      {wishlist.length === 0 && (
        <div className={styles.emptyState}>
          <p>No items saved yet</p>
          <Button
            className={styles.shopBtn}
            onClick={() => navigate("/products")}
          >
            Start Shopping
          </Button>
        </div>
      )}

      {/* LIST */}
      <div className={styles.list}>
        {wishlist.map((product) => (
          <div key={product._id} className={styles.fadeIn}>
            <WishlistCard
              product={product}
              onClick={() => navigate(`/product/${product._id}`)}
              onAddToCart={() => handleAddToCart(product._id)}
              onRemove={() => removeItem(product._id)}
            />
          </div>
        ))}
      </div>

      {/* FOOTER CTA */}
      {wishlist.length > 0 && (
        <Card className={styles.footerCard}>
          <Button
            className={styles.shopBtn}
            onClick={() => navigate("/products")}
          >
            Continue Shopping
          </Button>
        </Card>
      )}
    </Container>
  );
};

export default WishlistPage;
