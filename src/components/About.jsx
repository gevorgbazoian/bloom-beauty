import React, { useContext, useRef } from 'react';
import { ShieldCheck, Award, Sparkles, Truck } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import '../styles/sections.css';

const About = () => {
  const { language, t } = useContext(AppContext);
  const sectionRef = useRef(null);

  useGSAP(() => {
    // Set initial states before animating
    gsap.set('.about-image-pane', { opacity: 0, x: -50 });
    gsap.set('.about-text-pane > *', { opacity: 0, y: 30 });
    gsap.set('.feature-card', { opacity: 0, y: 40 });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Trigger GSAP transition to normal values
            gsap.to('.about-image-pane', {
              opacity: 1,
              x: 0,
              duration: 1.2,
              ease: 'power3.out'
            });

            gsap.to('.about-text-pane > *', {
              opacity: 1,
              y: 0,
              duration: 0.8,
              stagger: 0.15,
              ease: 'power3.out'
            });

            gsap.to('.feature-card', {
              opacity: 1,
              y: 0,
              duration: 1,
              stagger: 0.1,
              ease: 'power3.out'
            });

            // Stop observing once animation triggers
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 } // Trigger when 15% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, { scope: sectionRef });

  return (
    <section id="about" className="section about-section" ref={sectionRef}>
      <div className="container">
        {/* Brand Grid Info */}
        <div className="about-grid">
          {/* Left: Branding Image */}
          <div className="about-image-pane">
            <img 
              src="/images/gift_box.jpg" 
              alt="Bloom Cosmetics" 
              className="about-img"
            />
          </div>

          {/* Right: Text Description */}
          <div className="about-text-pane">
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>{language === 'am' ? 'Մեր Մասին' : 'About Us'}</span>
            </div>
            <h2 className="section-title" style={{ textAlign: 'left', margin: '0 0 1rem 0' }}>
              {language === 'am' ? 'Գեղեցկություն, որը ծաղկում է ներսից' : 'Beauty That Blooms From Within'}
            </h2>
            <p className="about-lead">
              {language === 'am' 
                ? '«Զգա՛ փափկություն։ Զգա՛ գեղեցկություն։ Զգա՛ Բլում։»'
                : '"Feel soft. Feel beautiful. Feel Bloom."'
              }
            </p>
            <p>
              {language === 'am'
                ? 'Bloom Beauty Cosmetics-ը ստեղծվել է այն գաղափարով, որ յուրաքանչյուր ոք արժանի է միայն ամենաբարձր որակի և օրիգինալ խնամքի միջոցների: Մենք մանրակրկիտ ընտրում և ներմուծում ենք աշխարհի լավագույն ապրանքանիշերը՝ երաշխավորելով, որ դրանք հասանելի են հենց Երևանում:'
                : 'Bloom Beauty Cosmetics was created on the philosophy that everyone deserves only the highest quality and authentic care products. We carefully curate and import leading skincare and beauty brands, ensuring they are readily available in Yerevan for immediate enjoyment.'
              }
            </p>
            <p>
              {language === 'am'
                ? 'Մեր նպատակն է ստեղծել ոչ միայն գնումների հարթակ, այլև տրամադրել շքեղության զգացում՝ անհատական նվեր տուփերի հավաքման մեր ծառայության և սիրով փաթեթավորված յուրաքանչյուր պատվերի միջոցով:'
                : 'Our goal is to create not just a shopping experience, but to provide a sense of luxury through our custom gift set builder and every order wrapped with elegance.'
              }
            </p>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="features-container">
          <div className="section-header" style={{ marginBottom: '3rem' }}>
            <h2 className="section-title" style={{ fontSize: '2rem' }}>{t('featuresTitle')}</h2>
          </div>

          <div className="features-grid">
            {/* Feature 1 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <ShieldCheck size={28} />
              </div>
              <h3>{t('feat1Title')}</h3>
              <p>{t('feat1Desc')}</p>
            </div>

            {/* Feature 2 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <Award size={28} />
              </div>
              <h3>{t('feat2Title')}</h3>
              <p>{t('feat2Desc')}</p>
            </div>

            {/* Feature 3 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <Sparkles size={28} />
              </div>
              <h3>{t('feat3Title')}</h3>
              <p>{t('feat3Desc')}</p>
            </div>

            {/* Feature 4 */}
            <div className="feature-card">
              <div className="feature-icon-wrapper">
                <Truck size={28} />
              </div>
              <h3>{t('feat4Title')}</h3>
              <p>{t('feat4Desc')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
