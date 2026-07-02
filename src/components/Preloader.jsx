import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import '../styles/preloader.css';

const Preloader = ({ onComplete }) => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      }
    });

    // 1. Initial elements fade-in
    tl.to('.preloader-logo', {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out'
    })
    .to('.preloader-tagline', {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out'
    }, '-=0.8')
    .to('.preloader-spinner', {
      opacity: 1,
      duration: 0.5
    }, '-=0.5')
    
    // 2. Wait state and fade-out of contents
    .to('.preloader-spinner', {
      opacity: 0,
      duration: 0.4,
      delay: 1.2
    })
    .to(['.preloader-logo', '.preloader-tagline'], {
      opacity: 0,
      y: -20,
      duration: 0.8,
      ease: 'power3.in',
      stagger: 0.1
    }, '-=0.2')
    
    // 3. Split-screen sliding reveal
    .to('.preloader-split-line', {
      opacity: 0,
      duration: 0.3
    })
    .to('.preloader-bg.top', {
      y: '-100%',
      duration: 1.2,
      ease: 'power4.inOut'
    })
    .to('.preloader-bg.bottom', {
      y: '100%',
      duration: 1.2,
      ease: 'power4.inOut'
    }, '-=1.2')
    
    // 4. Clean up container
    .to(containerRef.current, {
      display: 'none',
      duration: 0
    });

  }, { scope: containerRef });

  return (
    <div className="preloader-container" ref={containerRef}>
      <div className="preloader-split-line"></div>
      <div className="preloader-bg top"></div>
      <div className="preloader-bg bottom"></div>
      <div className="preloader-content">
        <h1 className="preloader-logo">
          Bloom <span>Beauty</span>
        </h1>
        <p className="preloader-tagline">Feel soft. Feel beautiful. Feel Bloom. 🌸</p>
        <div className="preloader-spinner"></div>
      </div>
    </div>
  );
};

export default Preloader;
