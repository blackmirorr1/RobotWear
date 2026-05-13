import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext'; // استيراد سياق اللغة المخصص
import { FaTrash, FaPlus, FaMinus, FaShoppingCart, FaCreditCard } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Cart = () => {
  const { cartItems, totalAmount, removeFromCart, updateQuantity, clearCart } = useCart();
  const { user } = useAuth();
  const { t, language } = useLanguage(); // جلب الدالة t ومتغير اللغة الحالي
  const navigate = useNavigate();

  // صياغة وعرض السعر ديناميكياً بناءً على العملة الحرة المختارة لكل لغة وبلد
  const formatPrice = (price) => {
    const numPrice = Number(price) || 0;
    switch (language) {
      case 'ar':
        return `${numPrice.toFixed(2)} $`; // يمكنك تخصيص الحقل لـ ج.م أو ريال حسب الرغبة
      case 'fr':
        return `${numPrice.toFixed(2)} €`;
      case 'zh':
        return `¥${numPrice.toFixed(2)}`;
      default:
        return `$${numPrice.toFixed(2)}`;
    }
  };

  const handleCheckout = () => {
    if (!user) {
      toast.error(
        language === 'ar' ? 'يرجى تسجيل الدخول أولاً' : 
        language === 'fr' ? 'Veuillez vous connecter d\'abord' : 
        language === 'zh' ? '请先登录' : 
        'Please log in first'
      );
      navigate('/login');
      return;
    }
    
    toast.success(
      language === 'ar' ? 'جاري معالجة الطلب... سيتم التواصل معك قريباً' : 
      language === 'fr' ? 'Traitement de la commande... Nous vous contacterons bientôt' : 
      language === 'zh' ? '订单处理中... 我们将很快与您联系' : 
      'Processing order... We will contact you soon'
    );
    
    setTimeout(() => {
      clearCart();
      navigate('/dashboard');
    }, 2000);
  };

  // واجهة السلة الفارغة المترجمة
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-32 px-4">
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <FaShoppingCart className="text-6xl text-gray-600 mx-auto mb-4" />
          </motion.div>
          <h2 className="text-2xl font-bold mb-2 text-white">{t('cart.empty')}</h2>
          <p className="text-gray-400 mb-6">
            {language === 'ar' ? 'أضف بعض المنتجات إلى سلتك للمتابعة' : 
             language === 'fr' ? 'Ajoutez des produits à votre panier pour continuer' : 
             language === 'zh' ? '向您的购物车添加一些产品以继续' : 
             'Add some products to your cart to proceed'}
          </p>
          <Link to="/shop">
            <button className="px-6 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] rounded-xl font-semibold text-white">
              {language === 'ar' ? 'تسوق الآن' : language === 'fr' ? 'Acheter maintenant' : language === 'zh' ? '立即看货' : 'Shop Now'}
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-4 text-white">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent mb-8">
          {t('cart.title')}
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card p-4 flex flex-col sm:flex-row gap-4 items-center border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md"
                >
                  <img
                    src={item.image && item.image.startsWith('http') ? item.image : `http://127.0.0.1:8000${item.image}`}
                    alt={item.name}
                    className="w-24 h-24 rounded-lg object-cover"
                    onError={(e) => {
                      e.target.src = 'unsplash.com';
                    }}
                  />
                  
                  <div className={`flex-1 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <h3 className="font-semibold text-lg">{item.name}</h3>
                    <p className="text-[#06B6D4] font-bold mt-1">{formatPrice(item.price)}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:text-[#8B5CF6] transition text-gray-300"
                      >
                        <FaMinus size={12} />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:text-[#8B5CF6] transition text-gray-300"
                      >
                        <FaPlus size={12} />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            <button
              onClick={clearCart}
              className="text-red-400 hover:text-red-300 transition flex items-center gap-2 mt-4 font-medium"
            >
              <FaTrash />
              {language === 'ar' ? 'تفريغ السلة' : language === 'fr' ? 'Vider le panier' : language === 'zh' ? '清空购物车' : 'Clear Cart'}
            </button>
          </div>

          {/* Order Summary (ملخص الحسبة المالي والعملات) */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-6 sticky top-24 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md"
            >
              <h2 className={`text-xl font-bold mb-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                {language === 'ar' ? 'ملخص الطلب' : language === 'fr' ? 'Résumé de la commande' : language === 'zh' ? '订单摘要' : 'Order Summary'}
              </h2>
              
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">{t('admin.stock') || 'المنتجات'}</span>
                  <span>{cartItems.length} {language === 'ar' ? 'منتج' : 'Items'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">
                    {language === 'ar' ? 'المجموع الفرعي' : language === 'fr' ? 'Sous-total' : language === 'zh' ? '小计' : 'Subtotal'}
                  </span>
                  <span>{formatPrice(totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">{t('cart.shipping')}</span>
                  <span className="text-green-500 font-semibold">{t('cart.free')}</span>
                </div>
                <div className="border-t border-white/20 pt-3">
                  <div className="flex justify-between font-bold text-lg">
                    <span>{t('cart.total')}</span>
                    <span className="text-[#8B5CF6]">{formatPrice(totalAmount)}</span>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCheckout}
                className="w-full py-3 bg-gradient-to-r from-[#6D28D9] to-[#4C1D95] text-white rounded-lg font-semibold flex items-center justify-center gap-2 shadow-lg hover:opacity-90 transition"
              >
                <FaCreditCard />
                {t('cart.checkout')}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
