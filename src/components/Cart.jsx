import React, { useContext, useState } from 'react';
import { ShoppingBag, X, Plus, Minus, Trash2, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { AppContext } from '../context/AppContext';
import '../styles/cart.css';

const Cart = () => {
  const { 
    language, 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    t 
  } = useContext(AppContext);

  // Track expanded custom sets
  const [expandedSets, setExpandedSets] = useState({});

  const toggleExpandSet = (itemId) => {
    setExpandedSets(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const formatPrice = (price) => {
    return `${price.toLocaleString('en-US')} ֏`;
  };

  const calculateSubtotal = () => {
    return cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  };

  const handleCheckout = () => {
    let message = language === 'am' 
      ? 'Բարև Ձեզ, ցանկանում եմ պատվիրել հետևյալ տեսականին Bloom Beauty-ից.\n\n'
      : 'Hello, I would like to order the following items from Bloom Beauty:\n\n';

    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name[language]} x ${item.quantity} - ${formatPrice(item.price * item.quantity)}\n`;
      if (item.isCustomSet) {
        const details = item.details;
        message += `   - Տուփ / Box: ${details.box.name[language]}\n`;
        message += `   - Ապրանքներ / Items:\n`;
        details.items.forEach(p => {
          message += `     * ${p.name[language]}\n`;
        });
        if (details.card && details.card.id !== 'card-none') {
          message += `   - Բացիկ / Card: ${details.card.name[language]}\n`;
          if (details.message) {
            message += `   - Մաղթանք / Note: "${details.message}"\n`;
          }
        }
      }
      message += '\n';
    });

    const total = calculateSubtotal();
    message += language === 'am' 
      ? `Ընդհանուր՝ ${formatPrice(total)}`
      : `Subtotal: ${formatPrice(total)}`;

    // Encode text and open WhatsApp
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/37499000000?text=${encodedText}`; // Placeholder phone number
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        className={`cart-overlay ${isCartOpen ? 'open' : ''}`}
        onClick={() => setIsCartOpen(false)}
      >
        {/* Drawer container */}
        <div 
          className="cart-drawer"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="cart-header">
            <h2>
              <ShoppingBag size={22} />
              {t('cartTitle')}
            </h2>
            <button 
              className="cart-close-btn"
              onClick={() => setIsCartOpen(false)}
              aria-label="Close cart"
            >
              <X size={18} />
            </button>
          </div>

          {/* Cart items workspace */}
          <div className="cart-items-container">
            {cart.length === 0 ? (
              <div className="cart-empty-message">
                <ShoppingBag size={48} strokeWidth={1} />
                <p>{t('cartEmpty')}</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img 
                    src={item.image} 
                    alt={item.name[language]} 
                    className="cart-item-image"
                  />
                  
                  <div className="cart-item-details">
                    <h3 className="cart-item-name">{item.name[language]}</h3>
                    <div className="cart-item-price">{formatPrice(item.price)}</div>
                    
                    {/* Expand details trigger for custom sets */}
                    {item.isCustomSet && (
                      <>
                        <button 
                          className="custom-set-details-toggle"
                          onClick={() => toggleExpandSet(item.id)}
                        >
                          {expandedSets[item.id] ? (
                            <>Hide details <ChevronUp size={12} /></>
                          ) : (
                            <>Show details <ChevronDown size={12} /></>
                          )}
                        </button>

                        {expandedSets[item.id] && (
                          <div className="custom-set-items-list">
                            <div className="custom-set-sub-title">📦 {item.details.box.name[language]}</div>
                            {item.details.items.map((subItem, idx) => (
                              <div key={idx} style={{ color: 'var(--text-secondary)' }}>• {subItem.name[language]}</div>
                            ))}
                            {item.details.card.id !== 'card-none' && (
                              <div style={{ color: 'var(--primary-dark)', fontStyle: 'italic', marginTop: '0.2rem' }}>
                                ✉️ {item.details.card.name[language]}
                                {item.details.message && ` - "${item.details.message}"`}
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    )}

                    {/* Quantity selectors */}
                    <div className="cart-item-qty-actions">
                      <button 
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="qty-val">{item.quantity}</span>
                      <button 
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Remove button */}
                  <button 
                    className="cart-item-delete"
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove item from cart"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer */}
          {cart.length > 0 && (
            <div className="cart-footer">
              <div className="cart-subtotal-row">
                <span className="cart-subtotal-label">{t('cartTotal')}</span>
                <span className="cart-subtotal-value">{formatPrice(calculateSubtotal())}</span>
              </div>
              
              <div className="cart-footer-actions">
                <button 
                  className="btn btn-primary"
                  onClick={handleCheckout}
                  style={{ gap: '0.8rem' }}
                >
                  <MessageCircle size={16} />
                  {t('cartCheckout')}
                </button>
                <button 
                  className="cart-clear-btn"
                  onClick={clearCart}
                >
                  {t('cartClear')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
