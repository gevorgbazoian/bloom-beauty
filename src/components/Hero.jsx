import React, { useState, useEffect, useRef, useContext } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import '../styles/hero.css';

const Hero = () => {
  const { t, products } = useContext(AppContext);
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef(null);

  // Filter 3 highlight items for the slideshow
  const highlightProducts = products.filter(p => 
    p.id === 'lip-oil-bloom' || p.id === 'signature-bloom-perfume' || p.id === 'bloom-luxury-box'
  );

  // Auto slide interval
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % highlightProducts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [highlightProducts.length]);

  // GSAP Entrance Animations
  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.5 }); // Wait briefly after preloader splits

    tl.to('.hero-title', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out'
    })
    .to('.hero-description', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.6')
    .to('.hero-ctas', {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.6')
    .from('.hero-slider-container', {
      opacity: 0,
      x: 50,
      duration: 1.2,
      ease: 'power3.out'
    }, '-=1');

  }, { scope: containerRef });

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section" ref={containerRef}>
      <div className="container hero-grid">
        {/* Left: Text Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>{t('originalOnly')}</span>
          </div>
          <h1 className="hero-title">
            <span>Feel soft.</span>
            <span>Feel beautiful.</span>
            <em>Feel Bloom. 🌸</em>
          </h1>
          <p className="hero-description">
            {t('heroSubtitle')}
          </p>
          <div className="hero-ctas">
            <button 
              className="btn btn-primary" 
              onClick={() => scrollToSection('catalog')}
            >
              {t('heroCTA1')}
              <ArrowRight size={16} />
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => scrollToSection('builder')}
            >
              {t('heroCTA2')}
            </button>
          </div>
        </div>

        {/* Right: Featured Products Slider */}
        <div className="hero-slider-container">
          {highlightProducts.map((product, idx) => (
            <div 
              key={product.id} 
              className={`hero-slide ${idx === currentSlide ? 'active' : ''}`}
            >
              <img 
                src={product.image} 
                alt={product.name.en} 
                className="hero-slide-image"
              />
              <div className="hero-slide-info">
                <p>{product.category === 'cosmetics' ? t('catCosmetics') : t('catSets')}</p>
                <h4>{product.name.en}</h4>
              </div>
            </div>
          ))}
          <div className="slider-dots">
            {highlightProducts.map((_, idx) => (
              <button 
                key={idx}
                className={`slider-dot ${idx === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
              ></button>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Down Mouse Indicator */}
      <div className="scroll-indicator" onClick={() => scrollToSection('catalog')}>
        <span>{t('navCatalog')}</span>
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
