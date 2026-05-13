import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext'; // استيراد سياق اللغة المخصص للمشروع
import { FaStar, FaShoppingCart, FaMinus, FaPlus, FaInfoCircle } from 'react-icons/fa';
import toast from 'react-hot-toast';

// لوحة مواصفات الروبوت الميكانيكية المستقبلية (Mechanical Target Visual)
const RobotTargetVisual = ({ fabricType, category }) => {
  const { language } = useLanguage();
  
  return (
    <div className="p-4 bg-[#070A14] border border-dashed border-[#06B6D4]/30 font-mono text-xs text-white rounded-none shadow-[0_0_15px_rgba(6,182,212,0.05)]">
      <p className="text-[#06B6D4] font-bold uppercase tracking-wider mb-3 animate-pulse">
        // SYSTEM TARGET DIAGRAM
      </p>
      <div className="space-y-2">
        <div className="flex justify-between p-2 bg-white/5 border-l-2 border-[#06B6D4]">
          <span>CORE SPECIFICATION:</span>
          <span className="text-[#06B6D4] font-bold uppercase">[ {fabricType} ]</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-[10px] pt-2">
          <div className="p-2 bg-black/40 border border-white/5">
            <span className="text-gray-500 block uppercase font-semibold">BASE JOINT</span>
            <span className="text-green-400 font-bold">[ SECURED ]</span>
          </div>
          <div className="p-2 bg-black/40 border border-white/5 border-orange-500/30">
            <span className="text-orange-400 block uppercase font-semibold">ACTUATOR</span>
            <span className="text-orange-400 font-bold">[ SHIELDED ]</span>
          </div>
          <div className="p-2 bg-black/40 border border-white/5">
            <span className="text-gray-500 block uppercase font-semibold">OVERLAY</span>
            <span className="text-[#06B6D4] font-bold">[ DEPLOYED ]</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { t, language } = useLanguage(); // تفعيل اللغات والترجمة الديناميكية
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  // تنسيق السعر بناءً على نظام العملات الحر المفتوح لكل لغة
  const formatPrice = (price) => {
    const numPrice = Number(price) || 0;
    switch (language) {
      case 'ar': return `${numPrice.toFixed(2)} $`; 
      case 'fr': return `${numPrice.toFixed(2)} €`;
      case 'zh': return `¥${numPrice.toFixed(2)}`;
      default: return `$${numPrice.toFixed(2)}`;
    }
  };

  useEffect(() => {
    setTimeout(() => {
      const mockProduct = {
        id: parseInt(id),
        name: id === '4' ? 'بدلة روبوت ذكية' : 'جاكيت روبوت احترافي',
        description: id === '4' 
          ? 'بدلة ذكية متكاملة مع نظام GPS ومضادة للسرقة. مصممة للروبوتات المتطورة.'
          : 'جاكيت عالي الجودة مصمم خصيصاً للروبوتات الصناعية. مصنوع من مواد مقاومة للحرارة والغبار.',
        price: id === '4' ? 199.99 : 99.99,
        rating: 5,
        reviews: id === '4' ? 234 : 128,
        image: id === '4' 
          ? 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=600'
          : 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=600',
        fabric: id === '4' ? 'تقني ذكي' : 'مقاوم للحرارة',
        category: id === '4' ? 'smart-apparel' : 'industrial'
      };
      setProduct(mockProduct);
      setLoading(false);
    }, 500);
  }, [id]);

  const handleAddToCart = () => {
    addToCart({ ...product, quantity }, quantity);
    toast.success(language === 'ar' ? 'تمت إضافة المنتج بنجاح' : 'Product added successfully');
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#05070F] pt-32 flex justify-center items-center">
        <div className="animate-pulse text-center font-mono">
          <div className="w-24 h-24 bg-[#06B6D4]/10 border border-[#06B6D4]/20 rounded-none mx-auto mb-4 animate-spin duration-1000" />
          <p className="text-[#06B6D4] tracking-widest">// LOADING DATA SYSTEM...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05070F] text-white pt-28 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* Product Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 250, damping: 25 }}
            className="p-3 bg-[#0B0F19] border border-white/5 rounded-none shadow-[0_0_25px_rgba(6,182,212,0.03)] relative"
          >
            {/*Scanner Line Effect*/}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-[#06B6D4] opacity-40 animate-pulse" />
            <img src={product.image} alt={product.name} className="w-full rounded-none filter contrast-115 brightness-95" />
          </motion.div>

          {/* Product Info Space */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 250, damping: 25 }}
            className="space-y-6 font-mono"
          >
            <h1 className="text-3xl font-bold tracking-tight text-white uppercase">
              &gt; {product.name}
            </h1>

            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={i < product.rating ? 'text-[#06B6D4]' : 'text-gray-800'} />
                ))}
              </div>
              <span className="text-gray-500">({product.reviews} {language === 'ar' ? 'تقييم نظام' : 'System Logs'})</span>
            </div>

            <p className="text-gray-400 text-sm font-sans leading-relaxed">{product.description}</p>

            <div className="text-3xl font-bold tracking-tighter text-white">
              {formatPrice(product.price)}
            </div>

            {/* Render Robot Tech Visula Diagram directly inside column block */}
            <RobotTargetVisual fabricType={product.fabric} category={product.category} />

            <div className="space-y-4 pt-2 border-t border-white/5">
              <div>
                <label className="block text-xs text-gray-500 uppercase mb-2">// SELECT QUANTITY:</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 rounded-none bg-white/5 border border-white/10 hover:border-[#06B6D4] transition"
                  >
                    <FaMinus size={11} />
                  </button>
                  <span className="text-lg font-bold w-10 text-center text-[#06B6D4]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 rounded-none bg-white/5 border border-white/10 hover:border-[#06B6D4] transition"
                  >
                    <FaPlus size={11} />
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Action Button - Cyber Grid Box */}
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="w-full py-4 bg-transparent border border-[#06B6D4] text-[#06B6D4] hover:bg-[#06B6D4]/10 text-sm font-bold tracking-widest uppercase rounded-none transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
            >
              <FaShoppingCart size={13} />
              {language === 'ar' ? 'تشغيل حزمة الشراء' : 'EXECUTE ADD TO CART'}
            </motion.button>
          </motion.div>
        </div>

        {/* Smart Features Section - Futuristic Technical Cards */}
        {product.category === 'smart-apparel' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 25 }}
            className="mt-16 border-t border-white/5 pt-12"
          >
            <h2 className="text-xl font-mono tracking-widest uppercase mb-8 text-center text-[#06B6D4]">
              // CORE SYSTEM MODULES ENABLED
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: '📍', title: 'GPS Tracking', desc: 'تتبع موقع روبوتك في الوقت الفعلي مع تحديثات لحظية', color: '#22C55E', shadow: 'shadow-[0_0_20px_rgba(34,197,94,0.15)]' },
                { icon: '🔒', title: 'Anti-theft Protection', desc: 'حماية ذكية ضد السرقة مع إنذار فوري وتتبع عن بعد', color: '#06B6D4', shadow: 'shadow-[0_0_20px_rgba(6,182,212,0.15)]' },
                { icon: '🔄', title: 'AI Smart Sync', desc: 'مزامنة ذكية مدعومة بالذكاء الاصطناعي مع جميع أجهزتك', color: '#A855F7', shadow: 'shadow-[0_0_20px_rgba(168,85,247,0.15)]' }
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -3 }}
                  className={`p-6 bg-[#0B0F19] border border-white/5 rounded-none text-center transition-all ${feature.shadow}`}
                >
                  <div className="text-4xl mb-3 filter drop-shadow-md">{feature.icon}</div>
                  <h3 className="text-md font-mono tracking-tight font-bold mb-2" style={{ color: feature.color }}>
                    &gt; {feature.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">{feature.desc}</p>
                  <div className="mt-4 h-[1px] w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
