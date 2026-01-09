import { useEffect, useState } from "react";
import { Button, Container, Card, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import styles from "./productListPage.module.css";
import {
  deleteProduct,
  getProducts,
} from "../../services/api/product.service";

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const loadProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data.products);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await deleteProduct(id);
      toast.success("Product deleted");
      loadProducts();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product");
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <Container className="py-4">
      <h3 className={styles.heading}>All Products</h3>

      <div className={styles.grid}>
        {products.map((p) => (
          <Card key={p._id} className={styles.productCard}>
            {/* IMAGE */}
            <div className={styles.imageWrap}>
              <img
                src={p.images?.[0] || "/no-image.png"}
                alt={p.name}
              />
            </div>

            {/* CONTENT */}
            <div className={styles.cardBody}>
              <h5 className={styles.productName}>{p.name}</h5>

              <div className={styles.meta}>
                <span>Category: {p.category}</span>
                <span>Stock: {p.stock}</span>
              </div>

              <div className={styles.footer}>
                <div className={styles.price}>₹{p.price}</div>

                <div className={styles.actions}>
                  <Button
                    size="sm"
                    className={styles.btnEdit}
                    onClick={() =>
                      navigate(`/admin/products/edit/${p._id}`)
                    }
                  >
                    Edit
                  </Button>

                  <Button
                    size="sm"
                    variant="danger"
                    className={styles.btnDelete}
                    onClick={() => handleDelete(p._id)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Container>
  );
}
