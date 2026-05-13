import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartAPI } from '../services/api';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(false);

  const getLang = () => localStorage.getItem('language') || 'ar';

  useEffect(() => {
    if (isAuthenticated) {
      fetchCartFromBackend();
    } else {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        const items = JSON.parse(savedCart);
        setCartItems(items);
        calculateTotal(items);
      }
    }
  }, [isAuthenticated]);

  const fetchCartFromBackend = async () => {
    setLoading(true);
    try {
      const response = await cartAPI.getAll();
      const items = response.data.results || response.data;
      setCartItems(items);
      calculateTotal(items);
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = (items) => {
    const total = items.reduce((sum, item) => {
      const price = Number(item.clothing_item_price || item.price) || 0;
      return sum + (price * item.quantity);
    }, 0);
    setTotalAmount(total);
  };

  const addToCart = async (product, quantity = 1, customText = '', robotModel = null) => {
    const currentLang = getLang();
    const cartItem = {
      clothing_item: product.id,
      quantity,
      custom_text: customText,
      robot_model: robotModel?.id || null,
    };

    if (isAuthenticated) {
      try {
        await cartAPI.add(cartItem);
        await fetchCartFromBackend();
      } catch (error) {
        toast.error(currentLang === 'ar' ? 'فشل إضافة المنتج إلى السلة' : 'Failed to add item');
      }
    } else {
      const existingItem = cartItems.find(item => item.id === product.id);
      let newCart;
      if (existingItem) {
        newCart = cartItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        newCart = [...cartItems, { ...product, quantity, customText, robotModel, totalPrice: product.price * quantity }];
      }
      setCartItems(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
      calculateTotal(newCart);
    }
  };

  const removeFromCart = async (itemId) => {
    const currentLang = getLang();
    if (isAuthenticated) {
      try {
        await cartAPI.remove(itemId);
        await fetchCartFromBackend();
        toast.success(currentLang === 'ar' ? 'تم إزالة المنتج من السلة' : 'Item removed');
      } catch (error) {
        toast.error(currentLang === 'ar' ? 'فشل إزالة المنتج' : 'Failed to remove item');
      }
    } else {
      const newCart = cartItems.filter(item => item.id !== itemId);
      setCartItems(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
      calculateTotal(newCart);
      toast.success(currentLang === 'ar' ? 'تم إزالة المنتج من السلة' : 'Item removed');
    }
  };

  const updateQuantity = async (itemId, newQuantity) => {
    const currentLang = getLang();
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }

    if (isAuthenticated) {
      try {
        await cartAPI.update(itemId, newQuantity);
        await fetchCartFromBackend();
      } catch (error) {
        toast.error(currentLang === 'ar' ? 'فشل تحديث الكمية' : 'Failed to update quantity');
      }
    } else {
      const newCart = cartItems.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity, totalPrice: item.price * newQuantity } : item
      );
      setCartItems(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
      calculateTotal(newCart);
    }
  };

  const clearCart = async () => {
    const currentLang = getLang();
    if (isAuthenticated) {
      try {
        await cartAPI.clear();
        setCartItems([]);
        setTotalAmount(0);
        toast.success(currentLang === 'ar' ? 'تم تفريغ السلة' : 'Cart cleared');
      } catch (error) {
        toast.error(currentLang === 'ar' ? 'فشل تفريغ السلة' : 'Failed to clear cart');
      }
    } else {
      setCartItems([]);
      localStorage.removeItem('cart');
      setTotalAmount(0);
      toast.success(currentLang === 'ar' ? 'تم تفريغ السلة' : 'Cart cleared');
    }
  };

  const getCartCount = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  const syncGuestCart = async () => {
    const currentLang = getLang();
    const guestCart = localStorage.getItem('cart');
    if (guestCart && isAuthenticated) {
      const items = JSON.parse(guestCart);
      for (const item of items) {
        try {
          await cartAPI.add({
            clothing_item: item.id,
            quantity: item.quantity,
            custom_text: item.customText || '',
            robot_model: item.robotModel?.id || null,
          });
        } catch (error) {
          console.error('Error syncing item:', error);
        }
      }
      localStorage.removeItem('cart');
      await fetchCartFromBackend();
      toast.success(currentLang === 'ar' ? 'تم مزامنة سلة التسوق' : 'Cart synced successfully');
    }
  };

  const value = {
    cartItems,
    totalAmount,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartCount,
    syncGuestCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
