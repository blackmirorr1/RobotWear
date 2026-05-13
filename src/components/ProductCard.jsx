import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaStar, FaHeart, FaShare, FaInfoCircle, FaTimes } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext'; 
import toast from 'react-hot-toast';

const ProductCard = ({ product, index }) => {
  const { addToCart } = useCart();
  const { t, language } = useLanguage(); 
  const [showFeatures, setShowFeatures] = useState(false);

  const getImageUrl = () => {
    if (product.image) {
      if (product.image.startsWith('http')) return product.image;
      return `http://127.0.0.1:8000${product.image}`;
    }
    return 'unsplash.com';
  };

  // ألوان نيون مستقبلية حادة بناءً على التصنيف
  const getTechTheme = (category) => {
    const themes = {
      'industrial': { color: '#F97316', shadow: 'shadow-[0_0_15px_rgba(249,115,22,0.3)]', border: 'hover:border-orange-500/60' }, // برتقالي صناعي
      'drone-covers': { color: '#22C55E', shadow: 'shadow-[0_0_15px_rgba(34,197,94,0.3)]', border: 'hover:border-green-500/60' }, // أخضر ليزر
      'robot-protectors': { color: '#06B6D4', shadow: 'shadow-[0_0_15px_rgba(6,182,212,0.3)]', border: 'hover:border-cyan-500/60' }, // أزرق كهربائي
      'smart-apparel': { color: '#A855F7', shadow: 'shadow-[0_0_15px_rgba(168,85,247,0.3)]', border: 'hover:border-purple-500/60' }
    };
    return themes[category] || { color: '#06B6D4', shadow: 'shadow-[0_0_15px_rgba(6,182,212,0.3)]', border: 'hover:border-cyan-500/60' };
  };

  const theme = getTechTheme(product.category);

  const formatPrice = (price) => {
    const numPrice = Number(price) || 0;
    switch (language) {
      case 'ar': return `${numPrice.toFixed(2)} $`; 
      case 'fr': return `${numPrice.toFixed(2)} €`;
      case 'zh': return `¥${numPrice.toFixed(2)}`;
      default: return `$${numPrice.toFixed(2)}`;
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        // حركات حاسمة وسريعة (Mechanical Tech Transition) بتقليص الـ damping وزيادة الـ stiffness
        transition={{ delay: index * 0.05, type: "spring", stiffness: 250, damping: 25 }}
        whileHover={{ scale: 1.02, y: -4 }}
        className={`group relative bg-[#0B0F19] border border-white/5 rounded-none overflow-hidden transition-all duration-300 ${theme.border} ${theme.shadow}`}
      >
        {/* تأثير خط المسح الوميضي التقني (Scanner Effect) أعلى الكارت */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent animate-pulse z-10" />

        {/* Category Badge - Neon Dynamic Style */}
        <div className="absolute top-4 left-4 z-10">
          <span 
            className="px-3 py-0.5 text-[10px] font-mono tracking-widest uppercase bg-black/80 border"
            style={{ color: theme.color, borderColor: `${theme.color}40` }}
          >
            {product.category || 'ITEM'}
          </span>
        </div>

        {/* Image Container */}
        <Link to={`/product/${product.id}`}>
          <div className="relative h-60 bg-black overflow-hidden border-b border-white/5">
            <img
              src={getImageUrl()}
              alt={product.name}
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 filter contrast-125 brightness-90"
            />
            {/* تأثير وميض خفيف متدرج */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-60" />
          </div>
        </Link>

        {/* Content */}
        <div className="p-4 bg-[#090D16]">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-md font-mono tracking-tight text-white hover:text-[#06B6D4] transition duration-300 line-clamp-1">
              &gt; {product.name}
            </h3>
          </Link>
          <p className="text-gray-400 text-xs mt-1 h-8 line-clamp-2 font-sans">{product.description}</p>

          {/* Technical Specs Meta */}
          <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3">
            <span className="text-[11px] font-mono text-gray-500 uppercase">[ {product.fabric_type || 'STANDARD'} ]</span>
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`w-1.5 h-3 rotate-12 ${i < 4 ? 'bg-[#06B6D4]' : 'bg-gray-800'}`} />
              ))}
            </div>
          </div>

          {/* Price and Add Action - Monospace Tech Font */}
          <div className="flex items-center justify-between mt-4">
            <span className="text-xl font-mono font-bold tracking-tight text-white">
              {formatPrice(product.price)}
            </span>
            
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => addToCart(product)}
              className="p-2.5 bg-transparent border border-white/10 hover:border-[#06B6D4] rounded-none group/btn transition-all duration-300 flex items-center justify-center"
              style={{ '--hover-color': theme.color }}
            >
              <FaShoppingCart size={13} className="text-gray-400 group-hover/btn:text-[#06B6D4] transition-colors" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default ProductCard;
