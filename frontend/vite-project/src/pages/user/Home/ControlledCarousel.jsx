import { useState } from "react";
import Carousel from "react-bootstrap/Carousel";

function ControlledCarousel() {
  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  return (
    <>
      {/* ================= INTERNAL CSS ================= */}
      <style>{`
        html, body {
          width: 100%;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }

        /* HERO CAROUSEL */
        .hero-carousel {
          margin-top: 10px; /* navbar height */
          width: 80vw;
          margin-left: calc(-50vw + 50%);
        }

        .carousel,
        .carousel-inner,
        .carousel-item {
          width: 100vw;
        }

        /* SLIDE */
        .hero-slide {
          width: 100vw;
          height: calc(100vh - 64px);
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* OVERLAY */
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to right,
            rgba(0,0,0,0.75),
            rgba(0,0,0,0.45),
            rgba(0,0,0,0.75)
          );
          z-index: 1;
        }

        /* CAPTION */
        .hero-caption {
          position: absolute;
          right: 8%;
          z-index: 2;
          max-width: 520px;
          padding: 28px 32px;
          background: rgba(0,0,0,0.45);
          backdrop-filter: blur(6px);
          border-radius: 12px;
          text-align: left;
          animation: fadeUp 1s ease forwards;
        }

        .hero-caption h1 {
          font-size: 42px;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 10px;
          letter-spacing: 1px;
        }

        .hero-caption p {
          font-size: 16px;
          color: #e0e0e0;
          margin: 0 0 20px 0;
          line-height: 1.6;
        }

        .hero-btn {
          display: inline-block;
          padding: 12px 24px;
          background: #ffc800;
          color: #000;
          text-decoration: none;
          font-weight: 600;
          border-radius: 25px;
          transition: all 0.3s ease;
        }

        .hero-btn:hover {
          background: #e6b800;
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(255, 200, 0, 0.4);
        }

        /* ANIMATION */
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* CONTROLS */
        .carousel-control-prev,
        .carousel-control-next {
          width: 5%;
        }

        .carousel-control-prev-icon,
        .carousel-control-next-icon {
          filter: brightness(1.4);
        }

        /* INDICATORS */
        .carousel-indicators {
          bottom: 20px;
        }

        .carousel-indicators button {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255,255,255,0.5);
        }

        .carousel-indicators .active {
          background: #ffc800;
        }

        /* MOBILE */
        @media (max-width: 768px) {
          .hero-slide {
            height: 85vh;
          }

          .hero-caption {
            right: 5%;
            left: 5%;
            text-align: center;
          }

          .hero-caption h1 {
            font-size: 28px;
          }
        }
      `}</style>

      {/* ================= CAROUSEL ================= */}
      <Carousel
        activeIndex={index}
        onSelect={handleSelect}
        fade
        controls
        indicators
        interval={4000}
        pause="hover"
        className="hero-carousel"
      >
        {/* SLIDE 1 */}
        <Carousel.Item>
          <div
            className="hero-slide"
            style={{ backgroundImage: "url('/8852817.jpg')" }}
          >
            <div className="hero-overlay" />
            <Carousel.Caption className="hero-caption">
              <h1>Premium Collection</h1>
              <p>Discover elegant designs crafted for every moment.</p>
              <a href="/products" className="hero-btn">Shop Now</a>
            </Carousel.Caption>
          </div>
        </Carousel.Item>

        {/* SLIDE 2 */}
        <Carousel.Item>
          <div
            className="hero-slide"
            style={{ backgroundImage: "url('/8125396.jpg')" }}
          >
            <div className="hero-overlay" />
            <Carousel.Caption className="hero-caption">
              <h1>New Arrivals</h1>
              <p>Fresh styles picked just for you — shop the latest trends.</p>
              <a href="/products" className="hero-btn">Explore Now</a>
            </Carousel.Caption>
          </div>
        </Carousel.Item>

        {/* SLIDE 3 */}
        <Carousel.Item>
          <div
            className="hero-slide"
            style={{ backgroundImage: "url('/4028484.jpg')" }}
          >
            <div className="hero-overlay" />
            <Carousel.Caption className="hero-caption">
              <h1>Classic Essentials</h1>
              <p>Timeless pieces that never go out of style.</p>
              <a href="/products" className="hero-btn">Discover More</a>
            </Carousel.Caption>
          </div>
        </Carousel.Item>
      </Carousel>
    </>
  );
}

export default ControlledCarousel;
