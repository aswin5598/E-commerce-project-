import { Container, Row, Col, Button, Form } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faHome,
    faBox,
    faInfoCircle,
    faEnvelope,
    faLocationDot,
    faPhone,
    faQuestionCircle,
    faShieldHalved,
    faTruck,
    faCreditCard,
    faHeadset
} from "@fortawesome/free-solid-svg-icons";
import {
    faFacebook,
    faTwitter,
    faInstagram,
    faYoutube
} from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
import { useState } from "react";

import styles from "./footer.module.css";

const Footer = () => {
    const [email, setEmail] = useState("");

    const handleSubscribe = (e) => {
        e.preventDefault();
        // Handle subscription logic here
        alert(`Subscribed with ${email}`);
        setEmail("");
    };

    return (
        <footer className={styles.footer}>
            {/* TOP SECTION */}
            <div className={styles.topSection}>
                <Container>
                    <Row className="mb-5">
                        {/* BRAND & NEWSLETTER */}
                        <Col lg={4} className="mb-4">
                            <h5 className={styles.brandTitle}>E-Cart</h5>
                            <p className={styles.brandTagline}>
                                Your ultimate destination for quality products. Fast delivery, trusted service, and unbeatable prices.
                            </p>
                            <div className={styles.newsletter}>
                                <h6 className={styles.newsletterTitle}>Stay Updated</h6>
                                <Form onSubmit={handleSubscribe} className={styles.newsletterForm}>
                                    <Form.Control
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className={styles.newsletterInput}
                                        required
                                    />
                                    <Button type="submit" className={styles.newsletterBtn}>
                                        Subscribe
                                    </Button>
                                </Form>
                            </div>
                        </Col>

                        {/* QUICK LINKS */}
                        <Col lg={2} md={3} className="mb-4">
                            <h6 className={styles.sectionTitle}>Quick Links</h6>
                            <ul className="list-unstyled">
                                <li><Link to="/" className={styles.linkItem}><FontAwesomeIcon icon={faHome} /> Home</Link></li>
                                <li><Link to="/products" className={styles.linkItem}><FontAwesomeIcon icon={faBox} /> Products</Link></li>
                                <li><Link to="/about" className={styles.linkItem}><FontAwesomeIcon icon={faInfoCircle} /> About Us</Link></li>
                                <li><Link to="/contact" className={styles.linkItem}><FontAwesomeIcon icon={faEnvelope} /> Contact</Link></li>
                            </ul>
                        </Col>

                        {/* CUSTOMER SERVICE */}
                        <Col lg={2} md={3} className="mb-4">
                            <h6 className={styles.sectionTitle}>Customer Service</h6>
                            <ul className="list-unstyled">
                                <li><Link to="#" className={styles.linkItem}><FontAwesomeIcon icon={faQuestionCircle} /> FAQ</Link></li>
                                <li><Link to="#" className={styles.linkItem}><FontAwesomeIcon icon={faTruck} /> Shipping Info</Link></li>
                                <li><Link to="#" className={styles.linkItem}><FontAwesomeIcon icon={faShieldHalved} /> Returns</Link></li>
                                <li><Link to="#" className={styles.linkItem}>Size Guide</Link></li>
                            </ul>
                        </Col>

                        {/* CONTACT INFO */}
                        <Col lg={2} md={3} className="mb-4">
                            <h6 className={styles.sectionTitle}>Contact Info</h6>
                            <ul className="list-unstyled">
                                <li className={styles.contactItem}><FontAwesomeIcon icon={faLocationDot} /> Wayanad, Kerala</li>
                                <li className={styles.contactItem}><FontAwesomeIcon icon={faPhone} /> +91 9072145598</li>
                                <li><Link to="mailto:E-CartSupport@gmail.com" className={styles.linkItem}><FontAwesomeIcon icon={faEnvelope} /> Support</Link></li>
                            </ul>
                        </Col>

                        {/* SOCIAL MEDIA */}
                        <Col lg={2} md={3} className="mb-4">
                            <h6 className={styles.sectionTitle}>Follow Us</h6>
                            <div className={styles.socialIcons}>
                                <a href="#" className={styles.socialLink}><FontAwesomeIcon icon={faFacebook} /></a>
                                <a href="#" className={styles.socialLink}><FontAwesomeIcon icon={faTwitter} /></a>
                                <a href="#" className={styles.socialLink}><FontAwesomeIcon icon={faInstagram} /></a>
                                <a href="#" className={styles.socialLink}><FontAwesomeIcon icon={faYoutube} /></a>
                            </div>
                        </Col>
                    </Row>

                    {/* FEATURES ROW */}
                    <Row className="mb-4">
                        <Col md={4} className="text-center mb-3">
                            <FontAwesomeIcon icon={faTruck} className={styles.featureIcon} />
                            <h6 className={styles.featureTitle}>Free Shipping</h6>
                            <p className={styles.featureText}>On orders over $50</p>
                        </Col>
                        <Col md={4} className="text-center mb-3">
                            <FontAwesomeIcon icon={faCreditCard} className={styles.featureIcon} />
                            <h6 className={styles.featureTitle}>Secure Payment</h6>
                            <p className={styles.featureText}>100% secure transactions</p>
                        </Col>
                        <Col md={4} className="text-center mb-3">
                            <FontAwesomeIcon icon={faHeadset} className={styles.featureIcon} />
                            <h6 className={styles.featureTitle}>24/7 Support</h6>
                            <p className={styles.featureText}>Always here to help</p>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* BOTTOM SECTION */}
            <div className={styles.bottomSection}>
                <Container>
                    <Row className="align-items-center">
                        <Col md={6}>
                            <p className={styles.bottomText}>
                                © {new Date().getFullYear()} E-Cart. All rights reserved. Made with ❤️ for quality shopping.
                            </p>
                        </Col>
                        <Col md={6} className="text-md-end">
                            <Link to="#" className={styles.bottomLink}>Privacy Policy</Link>
                            <Link to="#" className={styles.bottomLink}>Terms of Service</Link>
                        </Col>
                    </Row>
                </Container>
            </div>
        </footer>
    );
};

export default Footer;
