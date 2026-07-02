import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [language, setLanguage] = useState('am'); // 'am' (Armenian) or 'en' (English)
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Seed Product Database
  const products = [
    {
      id: 'lip-oil-bloom',
      category: 'cosmetics',
      name: {
        am: 'Bloom Շուրթերի Յուղ (Վարդագույն Փայլ)',
        en: 'Bloom Lip Glow Oil (Rose Sheer)'
      },
      description: {
        am: 'Սնուցող և փայլ հաղորդող շուրթերի յուղ՝ հարստացված բնական էքստրակտներով: Տալիս է փափկություն և թեթև վարդագույն երանգ:',
        en: 'Nourishing and high-shine lip oil enriched with natural extracts. Leaves lips feeling soft, hydrated with a sheer rosy glow.'
      },
      price: 4500, // AMD
      image: '/images/lip_oil.jpg',
      badge: { am: 'Ամենավաճառված', en: 'Best Seller' },
      inStock: true
    },
    {
      id: 'hyaluronic-serum',
      category: 'skincare',
      name: {
        am: 'Glow Հիալուրոնաթթվի Շիճուկ',
        en: 'Glow Hyaluronic Hydration Serum'
      },
      description: {
        am: 'Խորը խոնավեցնող շիճուկ, որը հարթեցնում է մաշկի կառուցվածքը և հաղորդում բնական փայլ։ Իդեալական է ամենօրյա խնամքի համար։',
        en: 'Deeply hydrating serum that plumps skin texture and restores natural radiance. Ideal for daily skincare routines.'
      },
      price: 8500,
      image: '/images/serum.jpg',
      badge: { am: 'Նորույթ', en: 'New' },
      inStock: true
    },
    {
      id: 'signature-bloom-perfume',
      category: 'cosmetics',
      name: {
        am: 'Bloom Signature Օծանելիք (50մլ)',
        en: 'Bloom Signature Eau de Parfum (50ml)'
      },
      description: {
        am: 'Ծաղկային և թեթև մրգային նուրբ բուրմունք, որն ուղեկցելու է Ձեզ ողջ օրվա ընթացքում: Յուրահատուկ և շքեղ:',
        en: 'A delicate floral and light fruity fragrance that accompanies you throughout the day. Unique and luxurious.'
      },
      price: 18000,
      image: '/images/perfume.jpg',
      badge: { am: 'Պրեմիում', en: 'Premium' },
      inStock: true
    },
    {
      id: 'shea-hand-cream',
      category: 'skincare',
      name: {
        am: 'Նուրբ Շի Յուղով Ձեռքերի Խնամքի Կրեմ',
        en: 'Ultra-Nourishing Shea Butter Hand Cream'
      },
      description: {
        am: 'Արագ ներծծվող և ինտենսիվ սնուցող կրեմ չոր մաշկի համար։ Պահպանում է խոնավությունը և պաշտպանում է շրջակա միջավայրից։',
        en: 'Fast-absorbing and intensively nourishing cream for dry skin. Locks in moisture and protects hands from environmental elements.'
      },
      price: 3200,
      image: '/images/hand_cream.jpg',
      badge: null,
      inStock: true
    },
    {
      id: 'bloom-luxury-box',
      category: 'sets',
      name: {
        am: 'Bloom Շքեղ Նվեր Սեթ',
        en: 'Bloom Luxury Gift Set'
      },
      description: {
        am: 'Հատուկ ընտրված խնամքի և կոսմետիկայի սեթ՝ գեղեցիկ փաթեթավորմամբ: Հիանալի նվեր Ձեր սիրելիներին:',
        en: 'Curated beauty and skincare set beautifully packaged. The perfect premium gift for your loved ones.'
      },
      price: 15000,
      image: '/images/gift_box.jpg',
      badge: { am: 'Հանրաճանաչ', en: 'Popular' },
      inStock: true
    },
    {
      id: 'rosewater-toner',
      category: 'skincare',
      name: {
        am: 'Օրգանական Վարդաջրով Տոնիկ',
        en: 'Organic Rosewater Soothing Toner'
      },
      description: {
        am: 'Թարմացնող և տոնուսավորող բնական վարդաջուր, որը հանգստացնում է մաշկը և պատրաստում խնամքի հաջորդ փուլերին:',
        en: 'Refreshing and toning natural rosewater that calms the skin and prepares it for subsequent skincare steps.'
      },
      price: 5200,
      image: '/images/rosewater.jpg',
      badge: null,
      inStock: true
    }
  ];

  // Translation Dictionaries
  const translations = {
    am: {
      brandName: 'Bloom Beauty',
      brandSub: 'Cosmetics',
      navHome: 'Գլխավոր',
      navCatalog: 'Տեսականի',
      navBuilder: 'Պատրաստիր Սեթ',
      navAbout: 'Մեր մասին',
      navContact: 'Կապ',
      heroTitle: 'Feel soft. Feel beautiful. Feel Bloom. 🌸',
      heroSubtitle: 'Միայն Օրիգինալ և Առկա Տեսականի Երևանում',
      heroCTA1: 'Տեսնել Տեսականին',
      heroCTA2: 'Պատրաստել Նվեր Սեթ',
      secCatalogTitle: 'Մեր Տեսականին',
      secCatalogSub: 'Միայն օրիգինալ և բարձրորակ խնամքի միջոցներ',
      catAll: 'Բոլորը',
      catSkincare: 'Խնամք',
      catCosmetics: 'Կոսմետիկա',
      catSets: 'Նվեր Սեթեր',
      addToCart: 'Ավելացնել Զամբյուղ',
      addedToCart: 'Ավելացված է',
      outOfStock: 'Առկա չէ',
      featuresTitle: 'Ինչու՞ ընտրել Bloom-ը',
      feat1Title: '100% Օրիգինալ',
      feat1Desc: 'Մենք երաշխավորում ենք յուրաքանչյուր ապրանքի բացառիկ օրիգինալությունը։',
      feat2Title: 'Առկա Տեսականի',
      feat2Desc: 'Բոլոր ցուցադրված ապրանքները պատրաստ են անմիջապես առաքման։',
      feat3Title: 'Շքեղ Փաթեթավորում',
      feat3Desc: 'Յուրաքանչյուր պատվեր ձևավորվում է սիրով և նրբագեղությամբ։',
      feat4Title: 'Արագ Առաքում',
      feat4Desc: 'Առաքում ողջ Հայաստանի տարածքում հնարավորինս կարճ ժամկետներում։',
      builderTitle: 'Պատրաստիր Քո Նվեր Սեթը ✨',
      builderSub: 'Հավաքիր անհատական նվեր տուփ՝ ընտրելով ձևավորումն ու պարունակությունը',
      builderStep1: '1. Ընտրիր Տուփը',
      builderStep2: '2. Ավելացրու Ապրանքներ (առավելագույնը 4)',
      builderStep3: '3. Ավելացրու Բացիկ',
      builderBox1Name: 'Շքեղ Վարդագույն Տուփ (Ժապավենով)',
      builderBox2Name: 'Կլասիկ Ոսկեգույն Տուփ',
      builderBox3Name: 'Էկո Կրաֆտ Տուփ',
      builderCardNone: 'Առանց Բացիկի',
      builderCardBday: 'Ծննդյան Շնորհավորանք',
      builderCardLove: 'Սիրով Քեզ համար',
      builderCardThank: 'Շնորհակալություն',
      builderCardPlaceholder: 'Գրեք Ձեր մաղթանքը այստեղ...',
      builderAddSetToCart: 'Ավելացնել Սեթը Զամբյուղ',
      builderLimitReached: 'Ապրանքների սահմանաչափը լրացել է',
      builderTotal: 'Ընդհանուր արժեքը՝',
      builderSuccess: 'Ձեր նվեր սեթը հաջողությամբ պատրաստվեց և ավելացվեց զամբյուղ։',
      cartTitle: 'Ձեր Զամբյուղը',
      cartEmpty: 'Զամբյուղը դատարկ է',
      cartTotal: 'Ընդհանուր՝',
      cartCheckout: 'Պատվիրել WhatsApp-ով',
      cartClear: 'Մաքրել Զամբյուղը',
      instaTitle: 'Միացեք մեզ Instagram-ում',
      instaSub: 'Հետևեք @bloom.beauty.am էջին վերջին նորությունների համար',
      footerText: 'Feel soft. Feel beautiful. Feel Bloom. 🌸 Խնամք, Կոսմետիկա և Օրիգինալ Նվեր սեթեր Երևանում:',
      footerRights: 'Բոլոր իրավունքները պաշտպանված են։',
      quickView: 'Մանրամասն',
      close: 'Փակել',
      originalProduct: 'Օրիգինալ Ապրանք'
    },
    en: {
      brandName: 'Bloom Beauty',
      brandSub: 'Cosmetics',
      navHome: 'Home',
      navCatalog: 'Catalog',
      navBuilder: 'Create Set',
      navAbout: 'About Us',
      navContact: 'Contact',
      heroTitle: 'Feel soft. Feel beautiful. Feel Bloom. 🌸',
      heroSubtitle: 'Only Original & Available cosmetics in Yerevan',
      heroCTA1: 'Shop Catalog',
      heroCTA2: 'Custom Gift Set',
      secCatalogTitle: 'Our Catalog',
      secCatalogSub: 'Only original, hand-picked premium beauty care products',
      catAll: 'All Products',
      catSkincare: 'Skincare',
      catCosmetics: 'Cosmetics',
      catSets: 'Gift Sets',
      addToCart: 'Add to Cart',
      addedToCart: 'Added',
      outOfStock: 'Out of Stock',
      featuresTitle: 'Why Choose Bloom',
      feat1Title: '100% Original',
      feat1Desc: 'We guarantee the authenticity of every single imported brand.',
      feat2Title: 'Available In-Stock',
      feat2Desc: 'All showcased products are available immediately in Yerevan.',
      feat3Title: 'Luxury Packaging',
      feat3Desc: 'Each order is styled with love and elegant brand packaging.',
      feat4Title: 'Fast Delivery',
      feat4Desc: 'Reliable and quick delivery across all regions of Armenia.',
      builderTitle: 'Create Your Gift Set ✨',
      builderSub: 'Design a personalized gift box by choosing the style, items, and card',
      builderStep1: '1. Choose Box Style',
      builderStep2: '2. Add Products (Max 4)',
      builderStep3: '3. Add a Greeting Card',
      builderBox1Name: 'Luxury Pink Box (With Ribbon)',
      builderBox2Name: 'Classic Golden Box',
      builderBox3Name: 'Eco Kraft Box',
      builderCardNone: 'No Greeting Card',
      builderCardBday: 'Happy Birthday',
      builderCardLove: 'With Love For You',
      builderCardThank: 'Thank You Card',
      builderCardPlaceholder: 'Write your personalized message here...',
      builderAddSetToCart: 'Add Custom Set to Cart',
      builderLimitReached: 'Maximum products reached',
      builderTotal: 'Total Cost:',
      builderSuccess: 'Your custom gift set has been created and added to the cart!',
      cartTitle: 'Shopping Cart',
      cartEmpty: 'Your cart is empty',
      cartTotal: 'Subtotal:',
      cartCheckout: 'Order via WhatsApp',
      cartClear: 'Clear Cart',
      instaTitle: 'Follow Us on Instagram',
      instaSub: 'Join @bloom.beauty.am for daily tips and beauty inspiration',
      footerText: 'Feel soft. Feel beautiful. Feel Bloom. 🌸 Skincare, Cosmetics and Original Gift sets in Yerevan.',
      footerRights: 'All Rights Reserved.',
      quickView: 'Quick View',
      close: 'Close',
      originalProduct: 'Original Product'
    }
  };

  // Cart Functions
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id && !item.isCustomSet);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id && !item.isCustomSet
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1, isCustomSet: false }];
    });
    setIsCartOpen(true);
  };

  const addCustomSetToCart = (customSet) => {
    setCart((prevCart) => [
      ...prevCart,
      {
        id: `custom-set-${Date.now()}`,
        name: {
          am: `Ինդիվիդուալ Սեթ (${customSet.box.name.am})`,
          en: `Custom Gift Set (${customSet.box.name.en})`
        },
        price: customSet.totalPrice,
        image: '/images/gift_box.jpg',
        quantity: 1,
        isCustomSet: true,
        details: customSet
      }
    ]);
    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
  };

  const updateQuantity = (cartItemId, amount) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + amount;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Helper function to translate static keys
  const t = (key) => {
    return translations[language][key] || key;
  };

  // Load cart from LocalStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('bloom_beauty_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error loading cart', e);
      }
    }
  }, []);

  // Sync cart to LocalStorage on change
  useEffect(() => {
    localStorage.setItem('bloom_beauty_cart', JSON.stringify(cart));
  }, [cart]);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        products,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        addCustomSetToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        t
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
