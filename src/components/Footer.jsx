import React, { useContext } from 'react';
import { Camera, MapPin, Phone, Mail, Sparkles, MessageCircle } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import '../styles/sections.css';

const Footer = () => {
  const { language, t } = useContext(AppContext);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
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
    <footer id="contact" className="footer-wrap">
      <div className="container">
        <div className="footer-grid">
          {/* Col 1: Brand Info */}
          <div className="footer-brand">
            <div className="footer-logo">
              Bloom <span>Beauty</span>
            </div>
            <p className="footer-brand-text">
              {t('footerText')}
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
              <a 
                href="https://www.instagram.com/bloom.beauty.am" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: 'var(--text-muted)', transition: 'var(--transition-fast)' }}
                onMouseEnter={(e) => e.target.style.color = 'var(--accent)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                aria-label="Instagram Profile"
              >
                <Camera size={20} />
              </a>
              <a 
                href="https://wa.me/37499000000" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{ color: 'var(--text-muted)', transition: 'var(--transition-fast)' }}
                onMouseEnter={(e) => e.target.style.color = 'var(--accent)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                aria-label="WhatsApp Contact"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="footer-links-col">
            <h3 className="footer-col-title">{language === 'am' ? 'Արագ Հղումներ' : 'Quick Links'}</h3>
            <ul className="footer-links-list">
              <li>
                <a href="#home" onClick={(e) => handleLinkClick(e, 'home')}>
                  {t('navHome')}
                </a>
              </li>
              <li>
                <a href="#catalog" onClick={(e) => handleLinkClick(e, 'catalog')}>
                  {t('navCatalog')}
                </a>
              </li>
              <li>
                <a href="#builder" onClick={(e) => handleLinkClick(e, 'builder')}>
                  {t('navBuilder')}
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleLinkClick(e, 'about')}>
                  {t('navAbout')}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div className="footer-contact-col">
            <h3 className="footer-col-title">{t('navContact')}</h3>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <MapPin size={18} />
                <span>{language === 'am' ? 'Երևան, Հայաստան (Առաքում)' : 'Yerevan, Armenia (Delivery)'}</span>
              </li>
              <li className="footer-contact-item">
                <Camera size={18} />
                <a 
                  href="https://www.instagram.com/bloom.beauty.am" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: 'inherit' }}
                >
                  @bloom.beauty.am
                </a>
              </li>
              <li className="footer-contact-item">
                <Phone size={18} />
                <span>+374 99 000000</span>
              </li>
              <li className="footer-contact-item">
                <Mail size={18} />
                <span>info@bloombeauty.am</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="footer-bottom">
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} {t('brandName')}. {t('footerRights')}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <Sparkles size={12} color="var(--accent)" />
            <span>Only Original & Available in Stock</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
