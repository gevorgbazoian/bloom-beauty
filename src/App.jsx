import React, { useState, useEffect } from 'react';
import { AppProvider } from './context/AppContext';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import GiftBuilder from './components/GiftBuilder';
import About from './components/About';
import InstagramFeed from './components/InstagramFeed';
import Footer from './components/Footer';
import Cart from './components/Cart';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger globally
gsap.registerPlugin(ScrollTrigger);

const MainAppContent = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Refresh ScrollTrigger after loading settles and DOM height expands
  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  // Custom Cursor Follower Logic
  useEffect(() => {
    const cursor = document.querySelector('.custom-cursor');
    
    const handleMouseMove = (e) => {
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    };

    const handleMouseOver = (e) => {
      // Add hover class when hovering over interactive nodes
      if (
        e.target.closest('button') || 
        e.target.closest('a') || 
        e.target.closest('.product-card') || 
        e.target.closest('.box-option-card') || 
        e.target.closest('.qty-btn') ||
        e.target.closest('.insta-item')
      ) {
        cursor?.classList.add('hovered');
      } else {
        cursor?.classList.remove('hovered');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Prevent scroll during preloading
  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isLoading]);

  return (
    <>
      {/* 1. Preloader Screen overlay */}
      <Preloader onComplete={() => setIsLoading(false)} />

      {/* 2. Custom luxury cursor */}
      <div className="custom-cursor"></div>

      {/* 3. Main content rendered alongside preloader split */}
      {!isLoading && (
        <div className="app-fade-in" style={{ animation: 'siteFadeIn 0.8s ease-out forwards' }}>
          <style>{`
            @keyframes siteFadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
          `}</style>
          
          <Navbar />
          <main>
            <Hero />
            <Catalog />
            <GiftBuilder />
            <About />
            <InstagramFeed />
          </main>
          <Footer />
          <Cart />
        </div>
      )}
    </>
  );
};

// Wrap main app with context provider
function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}

export default App;
