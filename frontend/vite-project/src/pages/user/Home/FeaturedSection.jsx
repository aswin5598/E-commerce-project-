import { useEffect, useState } from "react";
import { Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import ProductCard from "../../../components/ProductCard";
import styles from "./featuredSection.module.css";
import { getFeaturedProducts } from "../../../services/api/product.service";

const FeaturedSection = () => {
    const [featured, setFeatured] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const loadFeatured = async () => {
            try {
                const res = await getFeaturedProducts();
                setFeatured(res.data.products || []);
            } catch (err) {
                console.error(err);
            }
        };

        loadFeatured();
    }, []);

    return (
        <div className={styles.featuredWrapper}>
            <div className="container-fluid">
                <h2 className={styles.featuredTitle}>Featured Products</h2>
                <p className={styles.featuredSubtext}>Our top picks curated just for you</p>
                <div className={styles.featuredLine}></div>

                <Row className={`g-4 ${styles.productContainer}`}>
                    {featured.slice(0, 8).map((item) => (
                        <Col key={item._id} xs={6} sm={6} md={4} lg={3}>
                            <ProductCard product={item} />
                        </Col>
                    ))}
                </Row>

                {featured.length > 8 && (
                    <div className={styles.viewAllContainer}>
                        <Button
                            className={styles.viewAllBtn}
                            onClick={() => navigate('/products')}
                        >
                            View All Featured
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FeaturedSection;
