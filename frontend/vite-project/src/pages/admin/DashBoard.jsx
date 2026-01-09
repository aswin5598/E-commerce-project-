

import { useContext, useEffect } from "react";
import { Card, Row, Col, Carousel } from "react-bootstrap";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AdminContext } from "../../context/AdminContext";
import { AuthContext } from "../../context/AuthContext";
import styles from "./dashBoard.module.css";

const DashBoard = () => {
  const { orders, loadAllOrders } = useContext(AdminContext);
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    loadAllOrders();
  }, []);

  if (!orders || !Array.isArray(orders)) {
    return <p className="text-center mt-4">Loading dashboard...</p>;
  }

  // ----------- CALCULATIONS -----------
  const totalOrders = orders.length;

  const deliveredOrders = orders.filter(
    (o) => o.status === "Delivered"
  ).length;

  const cancelledOrders = orders.filter(
    (o) => o.status === "Cancelled"
  ).length;

  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.totalPrice, 0);

  // ----------- HELPERS -----------
  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className={styles.dashboardLayout}>
      {/* SIDEBAR */}
      <aside className={styles.sidebar}>
        <h3 className={styles.logo}>ADMIN PANEL</h3>

        <nav className={styles.menu}>
          <Link
            to="/admin/dashboard"
            className={`${styles.menuItem} ${
              isActive("/admin/dashboard") ? styles.active : ""
            }`}
          >
            Dashboard
          </Link>

          <Link
            to="/admin/orders"
            className={`${styles.menuItem} ${
              isActive("/admin/orders") ? styles.active : ""
            }`}
          >
            Orders
          </Link>

          <Link
            to="/admin/products"
            className={`${styles.menuItem} ${
              isActive("/admin/products") ? styles.active : ""
            }`}
          >
            Products
          </Link>

          <Link
            to="/admin/product-add"
            className={`${styles.menuItem} ${
              isActive("/admin/product-add") ? styles.active : ""
            }`}
          >
            Add Product
          </Link>
        </nav>

        <div className={styles.sidebarFooter}>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className={styles.main}>
        <h3 className={styles.heading}>Dashboard</h3>

        {/* STAT CARDS */}
        <Row className="g-3">
          <Col md={3}>
            <Card className={styles.statCard}>
              <Card.Body>
                <p>Total Revenue</p>
                <h4>₹{totalRevenue}</h4>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card className={styles.statCard}>
              <Card.Body>
                <p>Total Orders</p>
                <h4>{totalOrders}</h4>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card className={styles.statCard}>
              <Card.Body>
                <p>Delivered</p>
                <h4>{deliveredOrders}</h4>
              </Card.Body>
            </Card>
          </Col>

          <Col md={3}>
            <Card className={styles.statCard}>
              <Card.Body>
                <p>Cancelled</p>
                <h4>{cancelledOrders}</h4>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* CAROUSEL SECTION */}
        <Card className={`${styles.carouselCard} mt-4`}>
          <Card.Body className="p-0">
            <Carousel interval={3000} indicators={true}>
              <Carousel.Item>
                <div className={styles.carouselItem}>
                  <h4>Total Revenue</h4>
                  <p>₹{totalRevenue}</p>
                </div>
              </Carousel.Item>

              <Carousel.Item>
                <div className={styles.carouselItem}>
                  <h4>Total Orders</h4>
                  <p>{totalOrders}</p>
                </div>
              </Carousel.Item>

              <Carousel.Item>
                <div className={styles.carouselItem}>
                  <h4>Delivered Orders</h4>
                  <p>{deliveredOrders}</p>
                </div>
              </Carousel.Item>

              <Carousel.Item>
                <div className={styles.carouselItem}>
                  <h4>Cancelled Orders</h4>
                  <p>{cancelledOrders}</p>
                </div>
              </Carousel.Item>
            </Carousel>
          </Card.Body>
        </Card>
      </main>
    </div>
  );
};

export default DashBoard;



