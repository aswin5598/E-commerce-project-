import { Row, Col, Image } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faCartPlus } from "@fortawesome/free-solid-svg-icons";
import styles from "./wishlistCard.module.css";

const WishlistCard = ({ product, onRemove, onClick, onAddToCart }) => {
  const imgSrc = product.images?.[0] || "https://via.placeholder.com/80";

  return (
    <div className={styles.card} onClick={onClick}>
      {/* IMAGE */}
      <div className={styles.imageWrap}>
        <Image src={imgSrc} alt={product.name} />
      </div>

      {/* INFO */}
      <div className={styles.info}>
        <h6 className={styles.title}>{product.name}</h6>
        <p className={styles.price}>₹{product.price?.toLocaleString()}</p>

        {product.stock <= 0 ? (
          <span className={styles.outStock}>Out of stock</span>
        ) : product.stock < 5 ? (
          <span className={styles.lowStock}>
            Only {product.stock} left
          </span>
        ) : null}
      </div>

      {/* ACTIONS */}
      <div className={styles.actions}>
        <button
          className={styles.cartBtn}
          disabled={product.stock <= 0}
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart();
          }}
          title="Add to cart"
        >
          <FontAwesomeIcon icon={faCartPlus} />
        </button>

        <button
          className={styles.removeBtn}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          title="Remove"
        >
          <FontAwesomeIcon icon={faTrash} />
        </button>
      </div>
    </div>
  );
};

export default WishlistCard;
