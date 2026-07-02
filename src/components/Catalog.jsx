import React, { useState, useContext, useRef, useEffect } from 'react';
import { ShoppingBag, Eye, X, Check, Award, CheckCircle } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import '../styles/catalog.css';

const Catalog = () => {
  const { language, products, addToCart, t } = useContext(AppContext);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const gridRef = useRef(null);

  // Filter products based on active tag
  const filteredProducts = activeFilter === 'all' 
    ? products 
    : products.filter(p => p.category === activeFilter);

  // GSAP animation on catalog filter changes
  useGSAP(() => {
    if (gridRef.current) {
      gsap.fromTo(
        '.product-card',
        { opacity: 0, y: 30, scale: 0.95 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.6, 
          stagger: 0.06, 
          ease: 'power3.out',
          clearProps: 'transform' 
        }
      );
    }
  }, [activeFilter]);

  // Format price helper
  const formatPrice = (price) => {
    return `${price.toLocaleString('en-US')} ֏`;
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <section id="catalog" className="section catalog-section" ref={gridRef}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">{t('secCatalogTitle')}</h2>
          <p className="section-subtitle">{t('secCatalogSub')}</p>
        </div>

        {/* Category Filters */}
        <div className="catalog-filters">
          <button 
            className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            {t('catAll')}
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'skincare' ? 'active' : ''}`}
            onClick={() => setActiveFilter('skincare')}
          >
            {t('catSkincare')}
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'cosmetics' ? 'active' : ''}`}
            onClick={() => setActiveFilter('cosmetics')}
          >
            {t('catCosmetics')}
          </button>
          <button 
            className={`filter-btn ${activeFilter === 'sets' ? 'active' : ''}`}
            onClick={() => setActiveFilter('sets')}
          >
            {t('catSets')}
          </button>
        </div>

        {/* Product Cards Grid */}
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className="product-card"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="product-image-wrapper">
                {product.badge && (
                  <span className="product-badge">
                    {language === 'am' ? product.badge.am : product.badge.en}
                  </span>
                )}
                <img 
                  src={product.image} 
                  alt={product.name[language]} 
                  className="product-card-image"
                />
                
                {/* Actions Hover Overlay */}
                <div className="product-card-actions">
                  <button 
                    className="btn btn-primary product-card-btn"
                    onClick={(e) => handleAddToCart(e, product)}
                  >
                    <ShoppingBag size={16} />
                    {t('addToCart')}
                  </button>
                  <button 
                    className="btn btn-secondary product-card-btn"
                    style={{ border: '1px solid var(--text-light)', color: 'var(--text-light)' }}
                    onClick={() => setSelectedProduct(product)}
                  >
                    <Eye size={16} />
                    {t('quickView')}
                  </button>
                </div>
              </div>

              {/* Product Info footer */}
              <div className="product-info">
                <span className="product-category">
                  {product.category === 'skincare' ? t('catSkincare') : product.category === 'cosmetics' ? t('catCosmetics') : t('catSets')}
                </span>
                <h3 className="product-name">{product.name[language]}</h3>
                <div className="product-footer">
                  <span className="product-price">{formatPrice(product.price)}</span>
                  <button 
                    className="product-add-icon"
                    onClick={(e) => handleAddToCart(e, product)}
                    aria-label="Add to cart"
                  >
                    <ShoppingBag size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick View Product Modal */}
      {selectedProduct && (
        <div 
          className={`modal-overlay ${selectedProduct ? 'open' : ''}`}
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="modal-close-btn"
              onClick={() => setSelectedProduct(null)}
            >
              <X size={20} />
            </button>
            
            <div className="modal-image-pane">
              <img 
                src={selectedProduct.image} 
                alt={selectedProduct.name[language]} 
                className="modal-image"
              />
            </div>
            
            <div className="modal-info-pane">
              <span className="modal-tag">
                {selectedProduct.category === 'skincare' ? t('catSkincare') : selectedProduct.category === 'cosmetics' ? t('catCosmetics') : t('catSets')}
              </span>
              <h2 className="modal-name">{selectedProduct.name[language]}</h2>
              <div className="modal-price">{formatPrice(selectedProduct.price)}</div>
              <p className="modal-desc">{selectedProduct.description[language]}</p>
              
              <div className="modal-meta">
                <div className="modal-meta-item">
                  <CheckCircle size={16} />
                  <span>{t('originalProduct')}</span>
                </div>
                <div className="modal-meta-item">
                  <Award size={16} />
                  <span>{t('feat2Title')}</span>
                </div>
              </div>
              
              <div className="modal-actions">
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  style={{ flexGrow: 1 }}
                >
                  <ShoppingBag size={16} />
                  {t('addToCart')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Catalog;
