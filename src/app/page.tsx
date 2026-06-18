"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Product data for trending section
const trendingProducts = [
  {
    id: 8760998985877,
    title: "Ballerina graduated ring",
    vendor: "Design Lab",
    price: "$828.00 SGD",
    url: "/en-sg/products/ballerina-graduated-ring",
    image: "https://thefuturerocks.com/cdn/shop/files/Untitled-13-4.png?v=1747889176&width=4400",
    secondaryImage: "https://thefuturerocks.com/cdn/shop/files/0530_TFR_Group1_221.jpg?v=1750043151&width=3609",
    metalOptions: ["14K yellow gold", "14K white gold"]
  },
  {
    id: 8761005244565,
    title: "Ballerina graduated earrings",
    vendor: "Design Lab",
    price: "$828.00 SGD",
    url: "/en-sg/products/ballerina-graduated-earrings",
    image: "https://thefuturerocks.com/cdn/shop/files/Untitled-13-2.png?v=1747707410&width=4400",
    secondaryImage: "https://thefuturerocks.com/cdn/shop/files/0530_TFR_Group1_195.jpg?v=1750042922&width=3694",
    metalOptions: ["14K yellow gold", "14K white gold"]
  },
  {
    id: 8761004523669,
    title: "Ballerina graduated necklace",
    vendor: "Design Lab",
    price: "$893.00 SGD",
    url: "/en-sg/products/ballerina-graduated-necklace",
    image: "https://thefuturerocks.com/cdn/shop/files/Untitled-14-2.png?v=1747707706&width=4400",
    secondaryImage: "https://thefuturerocks.com/cdn/shop/files/0530_TFR_Group1_224_2bd686e4-b848-429a-b768-3117f235d26a.jpg?v=1750043117&width=3870",
    metalOptions: ["14K yellow gold", "14K white gold"]
  },
  {
    id: 9042399887509,
    title: "Pavé light pink cord bracelet 0.6ct",
    vendor: "Design Lab",
    price: "$263.00 SGD",
    url: "/en-sg/products/pave-light-pink-cord-bracelet-0-6ct",
    image: "https://thefuturerocks.com/cdn/shop/files/tennis-pink2.png?v=1769565366&width=2000",
    secondaryImage: "https://thefuturerocks.com/cdn/shop/files/tennis-pink1.png?v=1769565366&width=2000",
    metalOptions: ["925 Sterling silver"]
  },
  {
    id: 9042399821973,
    title: "Pavé light blue cord bracelet 0.6ct",
    vendor: "Design Lab",
    price: "$263.00 SGD",
    url: "/en-sg/products/pave-light-blue-cord-bracelet-0-6ct",
    image: "https://thefuturerocks.com/cdn/shop/files/tennis-lightblue2.png?v=1769565383&width=2000",
    secondaryImage: "https://thefuturerocks.com/cdn/shop/files/tennis-lightblue1.png?v=1769565383&width=2000",
    metalOptions: ["925 Sterling silver"]
  }
];

// Category data for shop by category section
const shopCategories = [
  {
    title: "All Rings",
    url: "/en-sg/collections/rings",
    image: "https://thefuturerocks.com/cdn/shop/files/powerful_curb.png?v=1779163644&width=936"
  },
  {
    title: "All Earrings",
    url: "/en-sg/collections/earrings",
    image: "https://thefuturerocks.com/cdn/shop/files/sunglasses_black.png?v=1779163306&width=1074"
  },
  {
    title: "All Necklaces",
    url: "/en-sg/collections/necklaces",
    image: "https://thefuturerocks.com/cdn/shop/files/Hearts_on_model2_plainbg.png?v=1779164502&width=1071"
  },
  {
    title: "All Bracelets",
    url: "/en-sg/collections/bracelets",
    image: "https://thefuturerocks.com/cdn/shop/files/wide_angle_hand.png?v=1779163512&width=2016"
  },
  {
    title: "All Pendants",
    url: "/en-sg/collections/pendants-charms",
    image: "https://thefuturerocks.com/cdn/shop/files/metalcan.png?v=1779163599&width=2160"
  }
];

// Custom row categories
const customRowCategories = [
  {
    title: "New Arrivals",
    description: "Upgrade your wardrobe with our latest addition.",
    url: "/en-sg/collections/new-arrivals",
    image: "https://thefuturerocks.com/cdn/shop/files/genz_model.png?v=1779162136&width=1526"
  },
  {
    title: "BESTSELLERS",
    description: "Explore our most-loved, elegant staples.",
    url: "/en-sg/collections/best-sellers",
    image: "https://thefuturerocks.com/cdn/shop/files/the_ring_crop_5c65def2-45eb-4d14-a315-adbb566b5e97.png?v=1779161918&width=2160"
  },
  {
    title: "READY TO SHIP",
    description: "A great selection for all gifting occasions.",
    url: "/en-sg/collections/in-stock-ready-to-ship",
    image: "https://thefuturerocks.com/cdn/shop/files/cooltonemodel.png?v=1779161357&width=1650"
  }
];

// Brand logos for scrolling promotion
const brandLogos = [
  { src: "https://cdn.shopify.com/s/files/1/0619/6150/2869/files/elle-logo-vector.svg?v=1729481234&width=2500", alt: "Elle", url: "https://sp.elle.co.jp/fashion/thefuturerocks/2311/" },
  { src: "https://cdn.shopify.com/s/files/1/0619/6150/2869/files/cropped-cropped-prestige-logo-new.webp?v=1737627365&width=1100", alt: "Prestige", url: "https://www.prestigeonline.com/hk/jewellery/jewellery-events/the-future-rocks-launches-the-ring-ii-with-adwoa-aboah/" },
  { src: "https://cdn.shopify.com/s/files/1/0619/6150/2869/files/800px-VOGUE_revista_-_logo.png?v=1729481234&width=800", alt: "Vogue", url: "https://www.vogue.co.jp/special-feature/2024-02/07/thefuturerocks" },
  { src: "https://cdn.shopify.com/s/files/1/0619/6150/2869/files/Madame_Figaro__logo__svg.png?v=1729481234&width=1200", alt: "Madame Figaro", url: "https://madame.lefigaro.fr/bijoux-et-montres/ou-trouver-une-bague-de-fiancailles-en-diamants-de-laboratoire-20231114" },
  { src: "https://cdn.shopify.com/s/files/1/0619/6150/2869/files/Women_s_Wear_Daily_logo_svg.png?v=1729481234", alt: "WWD", url: "https://wwd.com/sustainability/innovation/lightboxs-advancements-lab-grown-diamonds-1236261593/" }
];

// Slideshow data
const slideshowSlides = [
  {
    id: 1,
    title: "The brilliance of modern statement",
    buttonText: "explore curb-link collection",
    buttonUrl: "/en-sg/collections/curb-link-collection",
    desktopImage: "https://thefuturerocks.com/cdn/shop/files/webbanner.png?v=1778146630&width=2048",
    mobileImage: "https://thefuturerocks.com/cdn/shop/files/webbanner_square.png?v=1778146649&width=4000"
  },
  {
    id: 2,
    title: "Hearts aligned",
    buttonText: "shop new in",
    buttonUrl: "/en-sg/collections/essence-collection",
    desktopImage: "https://thefuturerocks.com/cdn/shop/files/new_heart_banner3_05199d3a-0517-43e5-bb17-83a9c98db874.png?v=1777540698&width=2048",
    mobileImage: "https://thefuturerocks.com/cdn/shop/files/new_heart_banner_square_b7377bb5-9354-4de8-9c4a-6586418bd362.png?v=1777541036&width=4000"
  },
  {
    id: 3,
    title: "Essence in every facet",
    buttonText: "explore Essence collection",
    buttonUrl: "/en-sg/collections/essence-collection",
    desktopImage: "https://thefuturerocks.com/cdn/shop/files/tennis_banner_blue_1024_2048.png?v=1764813629&width=2048",
    mobileImage: "https://thefuturerocks.com/cdn/shop/files/tennis_banner_blue_1024_1024.png?v=1764813631&width=4000"
  }
];

// Announcements data
const announcements = [
  { text: "FREE WOODEN JEWELRY BOX ON ORDERS +$250", link: "/en-sg/collections/all-jewelry" },
  { text: "NEW IN: HEART DUO SET", link: "https://thefuturerocks.com/products/pink-heart-necklace-set" },
  { text: "Free Shipping for orders over USD 300", link: "/en-sg/pages/faqs" },
  { text: "15% OFF FOR ORDERS OVER USD 650", link: "/en-sg/collections/all-jewelry" }
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(1);
  const [currentAnnouncement, setCurrentAnnouncement] = useState(0);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Auto-rotate slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideshowSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Auto-rotate announcements
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAnnouncement((prev) => (prev + 1) % announcements.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slideshowSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slideshowSlides.length) % slideshowSlides.length);
  };

  const nextAnnouncement = () => {
    setCurrentAnnouncement((prev) => (prev + 1) % announcements.length);
  };

  const prevAnnouncement = () => {
    setCurrentAnnouncement((prev) => (prev - 1 + announcements.length) % announcements.length);
  };

  return (
    <>
      {/* Font Awesome for icons */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div className="homepage-wrapper">
        {/* Announcement Bar */}
        <div className="announcement-bar">
          <div className="wide-container">
            <div className="announcement-bar-content">
              <div className="announcement-bar__left desktop-only">
                <div className="social-links">
                  <a href="https://www.facebook.com/thefuturerocks" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <i className="fab fa-facebook"></i>
                  </a>
                  <a href="https://www.instagram.com/thefuture.rocks/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="https://wa.me/85221923826?text=Hello,%20I%20browsed%20the%20website%20of%20THE%20FUTURE%20ROCKS%20and%20would%20like%20to%20know%20more.%20Thank%20you!" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                    <i className="fab fa-whatsapp"></i>
                  </a>
                  <a href="https://page.line.me/293jugsr" target="_blank" rel="noopener noreferrer" aria-label="Line">
                    <img src="//thefuturerocks.com/cdn/shop/files/line_x30.png?v=1763968842" alt="Line" width="20" height="20" />
                  </a>
                </div>
              </div>
              <div className="announcement-bar__middle">
                <div className="announcement-slider">
                  <div className="announcement active">
                    <a href={announcements[currentAnnouncement].link}>
                      {announcements[currentAnnouncement].text}
                    </a>
                  </div>
                </div>
                <div className="announcement-bar__controller">
                  <button className="announcement-button announcement-button--previous" onClick={prevAnnouncement}>
                    <i className="fas fa-chevron-left"></i>
                  </button>
                  <button className="announcement-button announcement-button--next" onClick={nextAnnouncement}>
                    <i className="fas fa-chevron-right"></i>
                  </button>
                </div>
              </div>
              <div className="announcement-bar__right desktop-only">
                <a href="/en-sg/apps/wishlist" className="wishlist-link">Wishlist</a>
                <div className="country-selector">
                  <button className="country-toggle">
                    Singapore (SGD $)
                    <i className="fas fa-chevron-down"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>



        {/* Slideshow Section */}
        <section className="slideshow-section">
          <div className="slideshow-container">
            <div className="slideshow-track">
              {slideshowSlides.map((slide, index) => (
                <div 
                  key={slide.id} 
                  className={`slide ${index === currentSlide ? 'active' : ''}`}
                  style={{ display: index === currentSlide ? 'block' : 'none' }}
                >
                  <picture>
                    <source media="(min-width: 768px)" srcSet={slide.desktopImage} />
                    <img src={slide.mobileImage} alt={slide.title} className="slide-image" />
                  </picture>
                  <div className="overlay-text">
                    <div className="overlay-text__inner">
                      <h2 className="overlay-text__title">{slide.title}</h2>
                      <a href={slide.buttonUrl} className="btn btn--secondary">{slide.buttonText}</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="slideshow-controls">
              <button className="slide-prev" onClick={prevSlide}>
                <i className="fas fa-chevron-left"></i>
              </button>
              <button className="slide-next" onClick={nextSlide}>
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
            <div className="slide-dots">
              {slideshowSlides.map((_, index) => (
                <button 
                  key={index} 
                  className={`dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                ></button>
              ))}
            </div>
          </div>
        </section>

        {/* Rich Text Section */}
        <section className="rich-text-section">
          <div className="container">
            <div className="rich-text-content">
              <h1>We are your online destination for everyday lab‑grown diamond &amp; gemstone jewelry.</h1>
              <a href="/en-sg/pages/our-story" className="btn btn--secondary">Our Story</a>
            </div>
          </div>
        </section>

        {/* Trending Collection Section */}
        <section className="trending-section">
          <h2 className="section-title"><a href="/en-sg/collections/feature">Trending</a></h2>
          <div className="products-carousel">
            <button className="carousel-prev">
              <i className="fas fa-chevron-left"></i>
            </button>
            <div className="products-grid">
              {trendingProducts.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <a href={product.url}>
                      <img src={product.image} alt={product.title} className="primary-image" />
                      {product.secondaryImage && (
                        <img src={product.secondaryImage} alt={product.title} className="secondary-image" />
                      )}
                    </a>
                    <button className="wishlist-btn" aria-label="Add to wishlist">
                      <i className="far fa-heart"></i>
                    </button>
                  </div>
                  <div className="product-info">
                    <div className="vendor">{product.vendor}</div>
                    <h3><a href={product.url}>{product.title}</a></h3>
                    <div className="price">{product.price}</div>
                    <div className="metal-options">
                      {product.metalOptions.map((metal, idx) => (
                        <span key={idx} className="metal-option">{metal}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="carousel-next">
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </section>

        {/* Shop By Category Section */}
        <section className="categories-section">
          <h2 className="section-title">SHOP BY CATEGORY</h2>
          <div className="categories-carousel">
            <button className="carousel-prev">
              <i className="fas fa-chevron-left"></i>
            </button>
            <div className="categories-grid">
              {shopCategories.map((category, index) => (
                <div key={index} className="category-card">
                  <a href={category.url}>
                    <img src={category.image} alt={category.title} />
                    <h3>{category.title}</h3>
                  </a>
                </div>
              ))}
            </div>
            <button className="carousel-next">
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </section>

        {/* Custom Row Section */}
        <section className="custom-row-section">
          <div className="custom-row-grid">
            {customRowCategories.map((category, index) => (
              <div key={index} className="custom-row-card">
                <a href={category.url}>
                  <img src={category.image} alt={category.title} />
                  <div className="overlay">
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                    <span className="btn btn--secondary">shop now</span>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Scrolling Promotion Section */}
        <section className="scrolling-promotion">
          <div className="scrolling-wrapper">
            {[...brandLogos, ...brandLogos, ...brandLogos].map((logo, index) => (
              <a key={index} href={logo.url} target="_blank" rel="noopener noreferrer" className="brand-logo">
                <img src={logo.src} alt={logo.alt} />
              </a>
            ))}
          </div>
        </section>

        {/* Get In Touch Section */}
        <section className="get-in-touch">
          <div className="container">
            <div className="get-in-touch-content">
              <div className="icon">
                <i className="far fa-comment-dots"></i>
              </div>
              <h2>Get in touch</h2>
              <p>Have questions about your order, or a general enquiry?</p>
              <div className="buttons">
                <a href="/en-sg/pages/contact" className="btn btn--primary">Email</a>
                <a href="https://wa.me/85221923826?text=Hello,%20I%20browsed%20the%20website%20of%20THE%20FUTURE%20ROCKS%20and%20would%20like%20to%20know%20more.%20Thank%20you!" className="btn btn--primary" target="_blank" rel="noopener noreferrer">Whatsapp</a>
              </div>
            </div>
          </div>
        </section>

        {/* Butterfly Mark Section */}
        <section className="butterfly-mark">
          <div className="container">
            <div className="butterfly-content">
              <span className="subheading">The Future Rocks is Butterfly Mark certified</span>
              <img src="https://cdn.shopify.com/s/files/1/0619/6150/2869/files/Butterfly_Mark_logo.svg?v=1749439403" alt="Butterfly Mark" />
              <p>Independent verification of the highest sustainability standards.</p>
            </div>
          </div>
        </section>



      </div>

      <style jsx>{`
        .homepage-wrapper {
          width: 100%;
          overflow-x: hidden;
        }

        .wide-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .desktop-only {
          display: none;
        }

        @media (min-width: 768px) {
          .desktop-only {
            display: flex;
          }
          .mobile-only {
            display: none;
          }
        }

        /* Announcement Bar */
        .announcement-bar {
          background: #ffffff;
          border-bottom: 1px solid #e8e8e8;
          padding: 10px 0;
        }

        .announcement-bar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
        }

        .announcement-bar__left .social-links {
          display: flex;
          gap: 15px;
        }

        .announcement-bar__left .social-links a {
          color: #1b2b27;
          font-size: 16px;
        }

        .announcement-bar__middle {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .announcement a {
          color: #1b2b27;
          text-decoration: none;
          font-size: 14px;
        }

        .announcement-button {
          background: none;
          border: none;
          cursor: pointer;
          color: #1b2b27;
        }

        .announcement-bar__right {
          display: flex;
          gap: 20px;
          align-items: center;
        }

        .wishlist-link {
          color: #1b2b27;
          text-decoration: none;
          font-size: 14px;
        }

        .country-toggle {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 14px;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        /* Header */
        .site-header {
          background: white;
          padding: 20px 0;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .header-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo-area__left {
          display: flex;
          gap: 15px;
          align-items: center;
        }

        .mobile-nav-toggle {
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
        }

        .search-link {
          color: #1b2b27;
          font-size: 20px;
        }

        .logo img {
          width: 260px;
          height: auto;
        }

        .logo-area__right {
          display: flex;
          gap: 20px;
          align-items: center;
        }

        .account-link, .cart-link {
          color: #1b2b27;
          font-size: 20px;
        }

        .main-nav {
          margin-top: 20px;
        }

        .nav-list {
          display: flex;
          justify-content: center;
          gap: 30px;
          list-style: none;
        }

        .nav-list a {
          text-decoration: none;
          color: #1b2b27;
          font-size: 15px;
          font-weight: bold;
          text-transform: uppercase;
        }

        /* Slideshow */
        .slideshow-section {
          position: relative;
        }

        .slideshow-container {
          position: relative;
          overflow: hidden;
        }

        .slide {
          position: relative;
        }

        .slide-image {
          width: 100%;
          height: auto;
        }

        .overlay-text {
          position: absolute;
          bottom: 20%;
          left: 0;
          right: 0;
          text-align: center;
          color: white;
        }

        .overlay-text__title {
          font-size: 40px;
          margin-bottom: 20px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .btn--secondary {
          background: transparent;
          border: 1px solid white;
          color: white;
          padding: 12px 30px;
          text-decoration: none;
          text-transform: uppercase;
          font-weight: bold;
          transition: all 0.3s ease;
        }

        .btn--secondary:hover {
          background: white;
          color: #1b2b27;
        }

        .slideshow-controls {
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-between;
          padding: 0 20px;
          transform: translateY(-50%);
        }

        .slide-prev, .slide-next {
          background: rgba(0,0,0,0.5);
          border: none;
          color: white;
          padding: 10px 15px;
          cursor: pointer;
          border-radius: 50%;
        }

        .slide-dots {
          position: absolute;
          bottom: 20px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: center;
          gap: 10px;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(255,255,255,0.5);
          border: none;
          cursor: pointer;
        }

        .dot.active {
          background: white;
        }

        /* Rich Text Section */
        .rich-text-section {
          padding: 80px 20px;
          text-align: center;
        }

        .rich-text-content h1 {
          font-size: 38px;
          font-family: 'SignifierRegular', serif;
          margin-bottom: 30px;
        }

        /* Trending Section */
        .trending-section {
          padding: 40px 20px;
        }

        .section-title {
          text-align: center;
          font-size: 28px;
          margin-bottom: 40px;
        }

        .section-title a {
          color: #1b2b27;
          text-decoration: none;
        }

        .products-carousel {
          position: relative;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
        }

        .product-card {
          background: white;
          transition: transform 0.3s ease;
        }

        .product-card:hover {
          transform: translateY(-5px);
        }

        .product-image {
          position: relative;
          overflow: hidden;
          aspect-ratio: 1/1;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: opacity 0.3s ease;
        }

        .secondary-image {
          position: absolute;
          top: 0;
          left: 0;
          opacity: 0;
        }

        .product-card:hover .secondary-image {
          opacity: 1;
        }

        .product-card:hover .primary-image {
          opacity: 0;
        }

        .wishlist-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          background: rgba(255,255,255,0.8);
          border: none;
          border-radius: 50%;
          width: 34px;
          height: 34px;
          cursor: pointer;
        }

        .product-info {
          padding: 15px;
          text-align: center;
        }

        .vendor {
          font-size: 12px;
          color: #666;
          margin-bottom: 5px;
        }

        .product-info h3 {
          font-size: 14px;
          margin-bottom: 5px;
        }

        .product-info h3 a {
          color: #1b2b27;
          text-decoration: none;
        }

        .price {
          font-size: 14px;
          margin-bottom: 10px;
        }

        .metal-options {
          display: flex;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .metal-option {
          font-size: 12px;
          padding: 4px 8px;
          background: #f8f8f8;
          border-radius: 4px;
        }

        .carousel-prev, .carousel-next {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: white;
          border: 1px solid #ddd;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          cursor: pointer;
          z-index: 10;
        }

        .carousel-prev {
          left: -20px;
        }

        .carousel-next {
          right: -20px;
        }

        /* Categories Section */
        .categories-section {
          padding: 40px 20px;
          background: #f8f8f8;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 20px;
        }

        .category-card {
          text-align: center;
        }

        .category-card img {
          width: 100%;
          aspect-ratio: 1/1;
          object-fit: cover;
          margin-bottom: 15px;
        }

        .category-card h3 {
          font-size: 16px;
        }

        .category-card a {
          text-decoration: none;
          color: #1b2b27;
        }

        /* Custom Row Section */
        .custom-row-section {
          padding: 40px 20px;
        }

        .custom-row-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .custom-row-card {
          position: relative;
          overflow: hidden;
        }

        .custom-row-card img {
          width: 100%;
          height: auto;
        }

        .custom-row-card .overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
          padding: 30px 20px 20px;
          text-align: center;
          color: white;
        }

        .custom-row-card .overlay h3 {
          margin-bottom: 10px;
        }

        .custom-row-card .overlay p {
          margin-bottom: 15px;
          font-size: 14px;
        }

        /* Scrolling Promotion */
        .scrolling-promotion {
          padding: 20px 0;
          overflow: hidden;
          background: #f8f8f8;
        }

        .scrolling-wrapper {
          display: flex;
          animation: scroll 30s linear infinite;
          width: fit-content;
        }

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .brand-logo {
          display: inline-block;
          padding: 0 30px;
        }

        .brand-logo img {
          height: 30px;
          width: auto;
        }

        /* Get In Touch */
        .get-in-touch {
          padding: 60px 20px;
          text-align: center;
        }

        .get-in-touch .icon {
          font-size: 40px;
          color: #1b2b27;
          margin-bottom: 20px;
        }

        .get-in-touch h2 {
          font-size: 28px;
          margin-bottom: 15px;
        }

        .get-in-touch .buttons {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin-top: 30px;
        }

        .btn--primary {
          background: #1b2b27;
          color: white;
          padding: 12px 30px;
          text-decoration: none;
          text-transform: uppercase;
          font-weight: bold;
          transition: all 0.3s ease;
        }

        .btn--primary:hover {
          background: #2a3a35;
        }

        /* Butterfly Mark */
        .butterfly-mark {
          padding: 40px 20px;
          text-align: center;
        }

        .butterfly-content .subheading {
          display: block;
          margin-bottom: 15px;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .butterfly-content img {
          width: 120px;
          margin-bottom: 20px;
        }

        /* Footer */
        .site-footer {
          background: #1b2b27;
          color: #c7c7c7;
          padding: 50px 0 20px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .footer-column h3 {
          color: white;
          font-size: 16px;
          margin-bottom: 20px;
        }

        .footer-column ul {
          list-style: none;
        }

        .footer-column li {
          margin-bottom: 10px;
        }

        .footer-column a {
          color: #c7c7c7;
          text-decoration: none;
          font-size: 14px;
        }

        .footer-column a:hover {
          color: white;
        }

        .footer-column .social-links {
          display: flex;
          gap: 15px;
          margin-top: 20px;
        }

        .footer-column .social-links a {
          font-size: 18px;
        }

        .footer-bottom {
          max-width: 1200px;
          margin: 40px auto 0;
          padding: 20px 20px 0;
          border-top: 1px solid rgba(255,255,255,0.1);
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 20px;
        }

        .footer-localization {
          display: flex;
          gap: 20px;
        }

        .country-toggle, .language-toggle {
          background: none;
          border: none;
          color: #c7c7c7;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .copyright {
          font-size: 12px;
        }

        .copyright a {
          color: #c7c7c7;
          text-decoration: none;
        }

        .footer-links {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .footer-links a {
          color: #c7c7c7;
          text-decoration: none;
          font-size: 12px;
        }

        /* Responsive */
        @media (max-width: 992px) {
          .custom-row-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .custom-row-grid {
            grid-template-columns: 1fr;
          }
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .overlay-text__title {
            font-size: 24px;
          }
          .rich-text-content h1 {
            font-size: 24px;
          }
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .get-in-touch .buttons {
            flex-direction: column;
            align-items: center;
          }
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
          .footer-localization {
            justify-content: center;
          }
          .footer-links {
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}