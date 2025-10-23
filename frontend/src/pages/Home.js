import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [stats, setStats] = useState({
    customers: 0,
    products: 0,
    orders: 0,
    satisfaction: 0
  });

  const features = [
    {
      icon: '🛒',
      title: 'Easy Shopping',
      description: 'Browse through our wide selection of products with intuitive navigation and smart search'
    },
    {
      icon: '🚚',
      title: 'Fast Delivery',
      description: 'Get your orders delivered quickly with our reliable shipping partners across the globe'
    },
    {
      icon: '💳',
      title: 'Secure Payment',
      description: 'Shop with confidence using our bank-level encrypted payment processing system'
    },
    {
      icon: '🔄',
      title: 'Easy Returns',
      description: '30-day hassle-free return policy with quick refund processing'
    },
    {
      icon: '📞',
      title: '24/7 Support',
      description: 'Round-the-clock customer support to help you with any queries'
    },
    {
      icon: '⭐',
      title: 'Premium Quality',
      description: 'Curated selection of high-quality products from trusted brands and sellers'
    }
  ];

  const trendingProducts = [
    { name: 'Wireless Headphones', price: '$129.99', image: '🎧', category: 'Electronics' },
    { name: 'Smart Watch', price: '$199.99', image: '⌚', category: 'Electronics' },
    { name: 'Running Shoes', price: '$89.99', image: '👟', category: 'Sports' },
    { name: 'Coffee Maker', price: '$149.99', image: '☕', category: 'Home' }
  ];

  useEffect(() => {
    // Animate stats counter
    const animateStats = () => {
      const targetStats = {
        customers: 10000,
        products: 5000,
        orders: 25000,
        satisfaction: 98
      };

      const duration = 2000;
      const steps = 60;
      const step = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setStats({
          customers: Math.floor(targetStats.customers * progress),
          products: Math.floor(targetStats.products * progress),
          orders: Math.floor(targetStats.orders * progress),
          satisfaction: Math.floor(targetStats.satisfaction * progress)
        });

        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, step);
    };

    animateStats();

    // Rotate features
    const featureInterval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 3000);

    return () => clearInterval(featureInterval);
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background"></div>
        <div className="hero-content">
          <div className="hero-badge">🔥 Trending Now</div>
          <h1>
            <span className="hero-gradient">Discover Amazing</span>
            <br />
            <span className="hero-highlight">Products & Deals</span>
          </h1>
          <p className="hero-subtitle">
            Shop from thousands of products with exclusive discounts, fast shipping, 
            and exceptional customer service. Your perfect shopping experience starts here.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="cta-button primary">
              <span className="btn-icon">🛍️</span>
              Start Shopping
            </Link>
            <Link to="/products?category=electronics" className="cta-button secondary">
              <span className="btn-icon">⚡</span>
              View Deals
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">{stats.customers}+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.products}+</div>
              <div className="stat-label">Quality Products</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.orders}+</div>
              <div className="stat-label">Orders Delivered</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.satisfaction}%</div>
              <div className="stat-label">Satisfaction Rate</div>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="floating-element element-1">🛒</div>
        <div className="floating-element element-2">🚚</div>
        <div className="floating-element element-3">⭐</div>
        <div className="floating-element element-4">💎</div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Our Store?</h2>
            <p>We're committed to providing the best shopping experience with these amazing features</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className={`feature-card ${index === currentFeature ? 'active' : ''}`}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <div className="feature-overlay"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products Section */}
      <section className="trending-section">
        <div className="container">
          <div className="section-header">
            <h2>🔥 Trending Products</h2>
            <p>Discover what everyone is loving right now</p>
          </div>
          <div className="trending-grid">
            {trendingProducts.map((product, index) => (
              <div key={index} className="trending-card">
                <div className="product-emoji">{product.image}</div>
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <span className="product-category">{product.category}</span>
                  <div className="product-price">{product.price}</div>
                </div>
                <div className="trending-badge">Hot</div>
              </div>
            ))}
          </div>
          <div className="section-actions">
            <Link to="/products" className="view-all-btn">
              View All Products
              <span className="btn-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Shopping?</h2>
            <p>Join thousands of satisfied customers and discover amazing deals today</p>
            <div className="cta-actions">
              <Link to="/register" className="cta-button large primary">
                Create Account
              </Link>
              <Link to="/products" className="cta-button large outline">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="trust-section">
        <div className="container">
          <div className="trust-badges">
            <div className="trust-badge">
              <div className="badge-icon">🔒</div>
              <span>Secure Payments</span>
            </div>
            <div className="trust-badge">
              <div className="badge-icon">🚚</div>
              <span>Free Shipping Over $50</span>
            </div>
            <div className="trust-badge">
              <div className="badge-icon">↩️</div>
              <span>30-Day Returns</span>
            </div>
            <div className="trust-badge">
              <div className="badge-icon">🏆</div>
              <span>Award Winning</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;