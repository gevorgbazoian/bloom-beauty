import React, { useState, useContext, useRef } from 'react';
import { Plus, Minus, CreditCard, Sparkles, Check, Trash2, ArrowRight } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import confetti from 'canvas-confetti';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import '../styles/builder.css';

const GiftBuilder = () => {
  const { language, products, addCustomSetToCart, t } = useContext(AppContext);
  const workspaceRef = useRef(null);

  // Available Box Designs
  const boxes = [
    {
      id: 'box-pink',
      name: {
        am: 'Շքեղ Վարդագույն Տուփ (Ժապավենով)',
        en: 'Luxury Pink Box (With Ribbon)'
      },
      price: 2500,
      image: '/images/gift_box.jpg'
    },
    {
      id: 'box-gold',
      name: {
        am: 'Կլասիկ Ոսկեգույն Տուփ',
        en: 'Classic Golden Box'
      },
      price: 2500,
      image: '/images/gift_box.jpg' // Using the main high-res gift box image
    },
    {
      id: 'box-kraft',
      name: {
        am: 'Էկո Կրաֆտ Տուփ',
        en: 'Eco Kraft Box'
      },
      price: 1500,
      image: '/images/gift_box.jpg'
    }
  ];

  // Card Options
  const cards = [
    { id: 'card-none', name: { am: t('builderCardNone'), en: t('builderCardNone') } },
    { id: 'card-bday', name: { am: t('builderCardBday'), en: t('builderCardBday') } },
    { id: 'card-love', name: { am: t('builderCardLove'), en: t('builderCardLove') } },
    { id: 'card-thank', name: { am: t('builderCardThank'), en: t('builderCardThank') } }
  ];

  // Configuration States
  const [selectedBox, setSelectedBox] = useState(boxes[0]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedCard, setSelectedCard] = useState(cards[0]);
  const [cardMessage, setCardMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Filter individual cosmetic products for selection (exclude sets category)
  const cosmeticsList = products.filter(p => p.category !== 'sets');

  const handleAddItem = (item) => {
    if (selectedItems.length >= 4) return;
    
    // Add item to custom set
    setSelectedItems((prev) => [...prev, item]);
    
    // GSAP Slot Animate
    setTimeout(() => {
      gsap.fromTo(
        `.canvas-slot:nth-child(${selectedItems.length + 1})`,
        { scale: 0.5, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.7)' }
      );
    }, 50);
  };

  const handleRemoveItem = (index) => {
    setSelectedItems((prev) => prev.filter((_, idx) => idx !== index));
  };

  const calculateTotal = () => {
    const boxCost = selectedBox.price;
    const itemsCost = selectedItems.reduce((acc, item) => acc + item.price, 0);
    return boxCost + itemsCost;
  };

  const handleCreateGiftSet = () => {
    const customSet = {
      box: selectedBox,
      items: selectedItems,
      card: selectedCard,
      message: cardMessage,
      totalPrice: calculateTotal()
    };

    addCustomSetToCart(customSet);
    
    // Trigger celebration confetti
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#B76E79', '#D4AF37', '#FAF9F6']
    });

    // Success State & Reset
    setShowSuccess(true);
    setTimeout(() => {
      setSelectedItems([]);
      setSelectedCard(cards[0]);
      setCardMessage('');
      setShowSuccess(false);
    }, 4000);
  };

  const formatPrice = (price) => {
    return `${price.toLocaleString('en-US')} ֏`;
  };

  return (
    <section id="builder" className="section builder-section" ref={workspaceRef}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">{t('builderTitle')}</h2>
          <p className="section-subtitle">{t('builderSub')}</p>
        </div>

        {/* Builder Workspace Layout */}
        <div className="builder-workspace">
          {/* Left Pane: Visual Box Canvas Preview */}
          <div className="builder-canvas">
            <h3>{selectedBox.name[language]}</h3>
            <div className="canvas-box-container">
              <img 
                src={selectedBox.image} 
                alt="Custom Box Mockup" 
                className="canvas-box-bg"
              />
              
              {/* Product slots overlay */}
              <div className="canvas-slots">
                {Array.from({ length: 4 }).map((_, idx) => {
                  const item = selectedItems[idx];
                  return (
                    <div key={idx} className={`canvas-slot ${item ? 'filled' : ''}`}>
                      {item ? (
                        <>
                          <img 
                            src={item.image} 
                            alt={item.name[language]} 
                            className="slot-image"
                          />
                          <button 
                            className="slot-remove-btn"
                            onClick={() => handleRemoveItem(idx)}
                            aria-label="Remove item"
                          >
                            <Minus size={10} />
                          </button>
                        </>
                      ) : (
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>+ Add</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {selectedCard.id !== 'card-none' && (
              <div className="canvas-card-badge">
                ✉️ {selectedCard.name[language]}
              </div>
            )}
          </div>

          {/* Right Pane: Configuration Controls */}
          <div className="builder-panel">
            {/* Step 1: Select Box Design */}
            <div className="builder-step">
              <h3 className="step-title">{t('builderStep1')}</h3>
              <div className="box-options">
                {boxes.map((box) => (
                  <div 
                    key={box.id} 
                    className={`box-option-card ${selectedBox.id === box.id ? 'selected' : ''}`}
                    onClick={() => setSelectedBox(box)}
                  >
                    <img 
                      src={box.image} 
                      alt={box.name[language]} 
                      className="box-option-img"
                    />
                    <div className="box-option-name">{box.name[language]}</div>
                    <div className="box-option-price">{formatPrice(box.price)}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2: Add Skincare and Cosmetics items */}
            <div className="builder-step">
              <h3 className="step-title">
                {t('builderStep2')}
                {selectedItems.length >= 4 && (
                  <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600, marginLeft: 'auto' }}>
                    ({t('builderLimitReached')})
                  </span>
                )}
              </h3>
              
              <div className="builder-items-list">
                {cosmeticsList.map((item) => {
                  const addedCount = selectedItems.filter(i => i.id === item.id).length;
                  return (
                    <div key={item.id} className="builder-item-row">
                      <img 
                        src={item.image} 
                        alt={item.name[language]} 
                        className="builder-item-thumb"
                      />
                      <div className="builder-item-info">
                        <div className="builder-item-name">{item.name[language]}</div>
                        <div className="builder-item-price">{formatPrice(item.price)}</div>
                      </div>
                      
                      <button 
                        className={`builder-item-action-btn ${addedCount > 0 ? 'added' : ''}`}
                        onClick={() => handleAddItem(item)}
                        disabled={selectedItems.length >= 4}
                        aria-label="Add item to custom box"
                      >
                        {addedCount > 0 ? (
                          <span style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>{addedCount}</span>
                        ) : (
                          <Plus size={16} />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Add Greeting Card and Note */}
            <div className="builder-step">
              <h3 className="step-title">{t('builderStep3')}</h3>
              <div className="card-options">
                {cards.map((c) => (
                  <div 
                    key={c.id} 
                    className={`card-option ${selectedCard.id === c.id ? 'selected' : ''}`}
                    onClick={() => setSelectedCard(c)}
                  >
                    {c.name[language]}
                  </div>
                ))}
              </div>

              {selectedCard.id !== 'card-none' && (
                <textarea 
                  className="card-message-input"
                  placeholder={t('builderCardPlaceholder')}
                  value={cardMessage}
                  onChange={(e) => setCardMessage(e.target.value)}
                />
              )}
            </div>

            {/* Summary & Trigger */}
            <div className="builder-summary">
              {showSuccess ? (
                <div style={{ color: 'var(--accent)', fontWeight: 600, display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
                  <Sparkles size={24} />
                  <span>{t('builderSuccess')}</span>
                </div>
              ) : (
                <>
                  <div className="summary-price-row">
                    <span className="summary-price-label">{t('builderTotal')}</span>
                    <span className="summary-price-amount">{formatPrice(calculateTotal())}</span>
                  </div>
                  <button 
                    className="btn btn-accent" 
                    onClick={handleCreateGiftSet}
                    disabled={selectedItems.length === 0}
                    style={{ width: '100%', gap: '0.8rem' }}
                  >
                    {t('builderAddSetToCart')}
                    <ArrowRight size={16} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GiftBuilder;
