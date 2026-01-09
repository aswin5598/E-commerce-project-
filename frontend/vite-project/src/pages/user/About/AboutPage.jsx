import { Container, Row, Col } from "react-bootstrap";
import styles from "./aboutPage.module.css";

const AboutPage = () => {
  return (
    <div className={styles.aboutWrapper}>

      {/* HERO */}
      <section className={styles.hero}>
        <Container>
          <h1 className={styles.heroTitle}>About E-Cart</h1>
          <p className={styles.heroText}>
            E-Cart is built to redefine online shopping with speed,
            simplicity, and trust—designed for modern lifestyles.
          </p>
          <span className={styles.heroDivider}></span>
        </Container>
      </section>

      {/* MISSION / VISION */}
      <section className={`${styles.aboutSection} ${styles.fadeUp}`}>
        <Container>
          <Row className="gy-4 align-items-center">
            <Col md={6}>
              <h2 className={styles.sectionTitle}>Our Mission</h2>
              <p className={styles.sectionText}>
                Our mission is to deliver a seamless shopping experience
                by blending premium products, smart logistics,
                and customer-first technology.
              </p>
            </Col>

            <Col md={6}>
              <h2 className={styles.sectionTitle}>Our Vision</h2>
              <p className={styles.sectionText}>
                We envision a future where online shopping is intuitive,
                transparent, and personalized—empowering customers
                with confidence at every step.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* COMPANY STATS */}
      <section className={`${styles.stats} ${styles.fadeUp}`}>
        <Container>
          <Row className="g-4 text-center">
            <Col md={3}>
              <div className={styles.statCard}>
                <h3>50K+</h3>
                <p>Happy Customers</p>
              </div>
            </Col>
            <Col md={3}>
              <div className={styles.statCard}>
                <h3>10K+</h3>
                <p>Products Listed</p>
              </div>
            </Col>
            <Col md={3}>
              <div className={styles.statCard}>
                <h3>99%</h3>
                <p>Delivery Success</p>
              </div>
            </Col>
            <Col md={3}>
              <div className={styles.statCard}>
                <h3>24/7</h3>
                <p>Customer Support</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* TIMELINE */}
      <section className={`${styles.timeline} ${styles.fadeUp}`}>
        <Container>
          <h2 className={styles.sectionTitleCentered}>Our Journey</h2>

          <div className={styles.timelineWrapper}>
            <div className={styles.timelineItem}>
              <span className={styles.timelineDot}></span>
              <div className={styles.timelineContent}>
                <h4>2022 – Idea Born</h4>
                <p>E-Cart was conceptualized to simplify digital commerce.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <span className={styles.timelineDot}></span>
              <div className={styles.timelineContent}>
                <h4>2023 – Platform Launch</h4>
                <p>Official launch with curated product categories.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <span className={styles.timelineDot}></span>
              <div className={styles.timelineContent}>
                <h4>2024 – Nationwide Expansion</h4>
                <p>Expanded logistics and seller partnerships.</p>
              </div>
            </div>

            <div className={styles.timelineItem}>
              <span className={styles.timelineDot}></span>
              <div className={styles.timelineContent}>
                <h4>2025 – Smart Commerce</h4>
                <p>AI-driven recommendations and faster deliveries.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FEATURES */}
      <section className={`${styles.features} ${styles.fadeUp}`}>
        <Container>
          <Row className="g-4">
            <Col md={4}>
              <div className={styles.featureCard}>
                <span className={styles.icon}>🚚</span>
                <h4>Fast Delivery</h4>
                <p>Optimized shipping networks for rapid delivery.</p>
              </div>
            </Col>

            <Col md={4}>
              <div className={styles.featureCard}>
                <span className={styles.icon}>🔐</span>
                <h4>Secure Payments</h4>
                <p>End-to-end encrypted payment processing.</p>
              </div>
            </Col>

            <Col md={4}>
              <div className={styles.featureCard}>
                <span className={styles.icon}>🎁</span>
                <h4>Premium Quality</h4>
                <p>Strict quality assurance for every product.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

    </div>
  );
};

export default AboutPage;
