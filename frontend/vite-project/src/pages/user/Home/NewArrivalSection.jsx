import { useEffect, useState } from "react";
import { Row, Col, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import ProductCard from "../../../components/ProductCard";
import styles from "./newArrivalSection.module.css";
import { getNewArrivalProducts } from "../../../services/api/product.service";

const NewArrivalSection = () => {
    const [newArrival, setNewArrival] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const loadNewArrival = async () => {
            try {
                const res = await getNewArrivalProducts();
                setNewArrival(res.data.products || []);
            } catch (err) {
                console.error(err);
            }
        };

        loadNewArrival();
    }, []);

    return (
        <div className={styles.arrivalWrapper}>
            <div className="container-fluid">
                <h2 className={styles.arrivalTitle}>New Arrivals</h2>
                <p className={styles.arrivalSubtext}>Fresh picks just added to our store</p>
                <div className={styles.arrivalLine}></div>

                <Row className={`g-4 ${styles.arrivalRow}`}>
                    {newArrival.slice(0, 8).map((item) => (
                        <Col key={item._id} xs={6} sm={6} md={4} lg={3}>
                            <ProductCard product={item} />
                        </Col>
                    ))}
                </Row>

                {newArrival.length > 8 && (
                    <div className={styles.viewAllContainer}>
                        <Button
                            className={styles.viewAllBtn}
                            onClick={() => navigate('/products')}
                        >
                            View All New Arrivals
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NewArrivalSection;
