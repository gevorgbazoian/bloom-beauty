import React, { useState, useEffect, useContext } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import '../styles/navbar.css';

const Navbar = () => {
  const { language, setLanguage, cart, setIsCartOpen, t } = useContext(AppContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const toggleLanguage = () => {
    setLanguage(language === 'am' ? 'en' : 'am');
  };

  const handleNavLinkClick = (targetId) => {
    setIsMobileOpen(false);
    const element = document.getElementById(targetId);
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
    <header className={`header-nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo */}
        <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); handleNavLinkClick('home'); }}>
          Bloom <span>Beauty</span>
        </a>

        {/* Desktop & Mobile Menu */}
        <nav>
          <ul className={`nav-menu ${isMobileOpen ? 'open' : ''}`}>
            <li>
              <a href="#home" className="nav-link active" onClick={(e) => { e.preventDefault(); handleNavLinkClick('home'); }}>
                {t('navHome')}
              </a>
            </li>
            <li>
              <a href="#catalog" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavLinkClick('catalog'); }}>
                {t('navCatalog')}
              </a>
            </li>
            <li>
              <a href="#builder" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavLinkClick('builder'); }}>
                {t('navBuilder')}
              </a>
            </li>
            <li>
              <a href="#about" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavLinkClick('about'); }}>
                {t('navAbout')}
              </a>
            </li>
            <li>
              <a href="#contact" className="nav-link" onClick={(e) => { e.preventDefault(); handleNavLinkClick('contact'); }}>
                {t('navContact')}
              </a>
            </li>
          </ul>
        </nav>

        {/* Action Buttons */}
        <div className="nav-actions">
          {/* Language Switcher */}
          <button className="lang-toggle" onClick={toggleLanguage}>
            {language === 'am' ? 'English' : 'Հայերեն'}
          </button>

          {/* Cart Icon */}
          <button className="cart-trigger" onClick={() => setIsCartOpen(true)}>
            <ShoppingBag size={20} />
            {totalCartItems > 0 && <span className="cart-badge">{totalCartItems}</span>}
          </button>

          {/* Hamburger Menu Icon */}
          <button className="menu-trigger" onClick={() => setIsMobileOpen(!isMobileOpen)}>
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
