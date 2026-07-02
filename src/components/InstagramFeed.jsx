import React, { useContext, useRef } from 'react';
import { AppContext } from '../context/AppContext';
import { Camera } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import '../styles/sections.css';

const InstagramFeed = () => {
  const { t } = useContext(AppContext);
  const gridRef = useRef(null);

  const feedItems = [
    { id: 1, image: '/images/lip_oil.jpg' },
    { id: 2, image: '/images/gift_box.jpg' },
    { id: 3, image: '/images/perfume.jpg' },
    { id: 4, image: '/images/serum.jpg' }
  ];

  useGSAP(() => {
    // Set initial states
    gsap.set('.insta-item', { opacity: 0, scale: 0.9, y: 30 });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to('.insta-item', {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: 'power3.out'
            });
            
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (gridRef.current) {
      observer.observe(gridRef.current);
    }

    return () => observer.disconnect();
  }, { scope: gridRef });

  return (
    <section id="instagram" className="section insta-section" ref={gridRef}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">{t('instaTitle')}</h2>
          <p className="section-subtitle">{t('instaSub')}</p>
        </div>

        {/* Feed Grid */}
        <div className="insta-grid">
          {feedItems.map((item) => (
            <a 
              key={item.id} 
              href="https://www.instagram.com/bloom.beauty.am" 
              target="_blank" 
              rel="noopener noreferrer"
              className="insta-item"
            >
              <img 
                src={item.image} 
                alt="Instagram Feed @bloom.beauty.am" 
                className="insta-img"
              />
              <div className="insta-overlay">
                <Camera size={28} />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;
