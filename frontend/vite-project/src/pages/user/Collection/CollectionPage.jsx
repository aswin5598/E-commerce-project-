import { Row, Col, Container, Spinner, Alert } from "react-bootstrap";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash, faTh, faList } from "@fortawesome/free-solid-svg-icons";
import FilterSidebar from "./FilterSidebar";
import ProductCard from "../../../components/ProductCard";
import { getProducts } from "../../../services/api/product.service";
import styles from "./collectionPage.module.css";

const CollectionPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [totalProducts, setTotalProducts] = useState(0);
    const [showProducts, setShowProducts] = useState(true);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const loadProducts = async () => {
            try {
                setLoading(true);
                setError(null);
                const res = await getProducts(location.search);
                setProducts(res.data.products || []);
                setTotalProducts(res.data.total || 0);
            } catch (err) {
                console.error(err);
                setError("Failed to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, [location.search]);

    const loadWithFilters = (filters = {}) => {
        const params = new URLSearchParams(location.search);

        if (filters.category) {
            params.forEach((value, key) => {
                const whitelist = ["category", "minPrice", "maxPrice", "sort"];
                if (!whitelist.includes(key)) {
                    params.delete(key);
                }
            });
        }

        Object.entries(filters).forEach(([key, value]) => {
            if (value) params.set(key, value);
            else params.delete(key);
        });

        navigate(`/products?${params.toString()}`);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    return (
        <div className={styles.collectionPage}>
            <Container fluid className={styles.collectionContainer}>
                {/* Header Section */}
                <motion.div
                    className={styles.collectionHeader}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className={styles.headerContent}>
                        <h1 className={styles.collectionTitle}>Discover Our Collection</h1>
                        <p className={styles.collectionSubtitle}>
                            Find the perfect items for your style
                        </p>
                        <div className={styles.productCount}>
                            {totalProducts > 0 && (
                                <span className={styles.countText}>
                                    {totalProducts} {totalProducts === 1 ? 'product' : 'products'} found
                                </span>
                            )}
                        </div>
                    </div>
                </motion.div>

                <Row className={styles.collectionRow}>
                    {/* Filter Sidebar */}
                    <Col xs={12} md={3} className={styles.filterCol}>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <FilterSidebar
                                onApply={loadWithFilters}
                                onClear={() => navigate("/products")}
                            />
                        </motion.div>
                    </Col>

                    {/* Products Grid */}
                    <Col xs={12} md={9} className={styles.productsCol}>
                        {/* View Controls */}
                        <motion.div
                            className={styles.viewControls}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            <div className={styles.controlButtons}>
                                <motion.button
                                    className={`${styles.controlBtn} ${showProducts ? styles.active : ''}`}
                                    onClick={() => setShowProducts(!showProducts)}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <FontAwesomeIcon icon={showProducts ? faEye : faEyeSlash} />
                                    <span>{showProducts ? 'Hide' : 'Show'} Products</span>
                                </motion.button>

                                <div className={styles.viewModeButtons}>
                                    <motion.button
                                        className={`${styles.viewModeBtn} ${viewMode === 'grid' ? styles.active : ''}`}
                                        onClick={() => setViewMode('grid')}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <FontAwesomeIcon icon={faTh} />
                                        <span>Grid</span>
                                    </motion.button>

                                    <motion.button
                                        className={`${styles.viewModeBtn} ${viewMode === 'list' ? styles.active : ''}`}
                                        onClick={() => setViewMode('list')}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <FontAwesomeIcon icon={faList} />
                                        <span>List</span>
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>

                        <AnimatePresence>
                            {showProducts && (
                                <>
                                    {loading && (
                                        <motion.div
                                            className={styles.loadingContainer}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                        >
                                            <Spinner animation="border" variant="primary" className={styles.loadingSpinner} />
                                            <p className={styles.loadingText}>Loading amazing products...</p>
                                        </motion.div>
                                    )}

                                    {error && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <Alert variant="danger" className={styles.errorAlert}>
                                                {error}
                                            </Alert>
                                        </motion.div>
                                    )}

                                    {!loading && !error && (
                                        <AnimatePresence mode="wait">
                                            {products.length === 0 ? (
                                                <motion.div
                                                    key="no-products"
                                                    className={styles.noProducts}
                                                    initial={{ opacity: 0, scale: 0.9 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.9 }}
                                                    transition={{ duration: 0.4 }}
                                                >
                                                    <div className={styles.noProductsIcon}>🛍️</div>
                                                    <h3 className={styles.noProductsTitle}>No products found</h3>
                                                    <p className={styles.noProductsText}>
                                                        Try adjusting your filters or browse our full collection
                                                    </p>
                                                </motion.div>
                                            ) : (
                                                <motion.div
                                                    key="products-grid"
                                                    className={styles.productsGrid}
                                                    variants={containerVariants}
                                                    initial="hidden"
                                                    animate="visible"
                                                >
                                                    <Row className={`g-4 ${viewMode === 'list' ? styles.listView : ''}`}>
                                                        {products.map((product, index) => (
                                                            <Col
                                                                key={product._id}
                                                                xs={viewMode === 'list' ? 12 : 6}
                                                                sm={viewMode === 'list' ? 12 : 6}
                                                                md={viewMode === 'list' ? 12 : 4}
                                                                lg={viewMode === 'list' ? 12 : 3}
                                                                xl={viewMode === 'list' ? 12 : 3}
                                                            >
                                                                <motion.div
                                                                    variants={itemVariants}
                                                                    whileHover={{ y: -10 }}
                                                                    transition={{ duration: 0.3 }}
                                                                >
                                                                    <ProductCard product={product} index={index} />
                                                                </motion.div>
                                                            </Col>
                                                        ))}
                                                    </Row>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    )}
                                </>
                            )}
                        </AnimatePresence>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default CollectionPage;
