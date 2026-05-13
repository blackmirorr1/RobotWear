import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { productsAPI, categoriesAPI } from '../services/api';
import { FaSearch, FaFilter, FaSpinner } from 'react-icons/fa';
// 1. استيراد سياق اللغة المخصص الخاص بمشروعك
import { useLanguage } from '../context/LanguageContext'; // تأكد من صحة مسار الملف المكتشف لديك

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

const Shop = () => {
  // 2. استدعاء دالة الترجمة المخصصة t ومتغير اللغة الحالي language
  const { t, language } = useLanguage();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('default');
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch categories on mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // Fetch products when filters change
  useEffect(() => {
    fetchProducts();
  }, [searchTerm, selectedCategory, priceRange, sortBy, currentPage]);

  const fetchCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      let fetchedCategories = [];
      if (Array.isArray(response.data)) {
        fetchedCategories = response.data;
      } else if (response.data && Array.isArray(response.data.results)) {
        fetchedCategories = response.data.results;
      }
      
      // تعريب كلمة "الكل" ديناميكياً باستخدام t()
      setCategories([{ id: 'all', name: t('nav.all') || 'الكل' }, ...fetchedCategories]);
    } catch (error) {
      console.error('Error fetching categories:', error);
      setCategories([{ id: 'all', name: 'الكل' }]);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = { page: currentPage, page_size: 12 };
      if (searchTerm) params.search = searchTerm;
      if (selectedCategory && selectedCategory !== 'all') params.category = selectedCategory;
      if (priceRange.min > 0) params.min_price = priceRange.min;
      if (priceRange.max < 1000) params.max_price = priceRange.max;
      if (sortBy === 'price-asc') params.ordering = 'price';
      if (sortBy === 'price-desc') params.ordering = '-price';
      if (sortBy === 'rating') params.ordering = '-rating';
      
      const response = await productsAPI.getAll(params);
      if (response.data && response.data.results) {
        setProducts(response.data.results);
        setTotalPages(Math.ceil((response.data.count || response.data.results.length) / 12));
      } else if (Array.isArray(response.data)) {
        setProducts(response.data);
        setTotalPages(Math.ceil(response.data.length / 12));
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // مصفوفة الخيارات مترجمة لتتوافق مع اللغات الأربعة
  const categoryOptions = [
    { id: 'all', name: language === 'ar' ? 'الكل' : language === 'fr' ? 'Tout' : language === 'zh' ? '全部' : 'All', icon: '🎯' },
    { id: 'industrial', name: language === 'ar' ? 'صناعي' : language === 'fr' ? 'Industriel' : language === 'zh' ? '工业' : 'Industrial', icon: '🏭' },
    { id: 'service', name: language === 'ar' ? 'خدمي' : language === 'fr' ? 'Service' : language === 'zh' ? '服务' : 'Service', icon: '🤖' },
    { id: 'medical', name: language === 'ar' ? 'طبي' : language === 'fr' ? 'Médical' : language === 'zh' ? '医疗' : 'Medical', icon: '🏥' },
    { id: 'drone-covers', name: 'Drone Covers', icon: '🚁' },
    { id: 'robot-protectors', name: 'Robot Protectors', icon: '🛡️' },
    { id: 'smart-apparel', name: 'Smart Apparel', icon: '💡' },
  ];

  if (loading && products.length === 0) {
    return (
      <div className="min-h-screen pt-32 flex justify-center items-center">
        <FaSpinner className="text-4xl text-[#8B5CF6] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="text-center mb-12"
        >
          {/* 3. تطبيق دالة t() لجلب النصوص المترجمة للمتجر */}
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            {t('shop.title')}
          </h1>
          <p className="text-gray-300 text-lg">
            {t('shop.subtitle')}
          </p>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 100, damping: 15 }}
          className="glass-card p-4 mb-8"
        >
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={t('shop.search')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/10 rounded-lg focus:outline-none focus:border-[#8B5CF6] border border-transparent focus:border-[#8B5CF6]"
              />
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 bg-white/10 rounded-lg flex items-center gap-2 hover:bg-white/20 transition"
            >
              <FaFilter />
              <span>{t('shop.filter')}</span>
            </button>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-white/10 rounded-lg focus:outline-none cursor-pointer text-black"
            >
              <option value="default">{t('shop.sortDefault')}</option>
              <option value="price-asc">{t('shop.sortPriceAsc')}</option>
              <option value="price-desc">{t('shop.sortPriceDesc')}</option>
              <option value="rating">{t('shop.sortRating')}</option>
            </select>
          </div>

          {/* Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 15 }}
                className="mt-4 pt-4 border-t border-white/10"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {language === 'ar' ? 'الفئة' : language === 'fr' ? 'Catégorie' : language === 'zh' ? '类别' : 'Category'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {categoryOptions.map(cat => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`px-3 py-1 rounded-full text-sm transition ${
                            selectedCategory === cat.id
                              ? 'bg-gradient-to-r from-[#6D28D9] to-[#4C1D95] text-white'
                              : 'bg-white/10 hover:bg-white/20'
                          }`}
                        >
                          <span className="ml-1">{cat.icon}</span>
                          {cat.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      {language === 'ar' ? 'نطاق السعر' : language === 'fr' ? 'Gamme de prix' : language === 'zh' ? '价格范围' : 'Price Range'}
                    </label>
                    <div className="flex gap-4 items-center">
                      <input
                        type="number"
                        value={priceRange.min}
                        onChange={(e) => setPriceRange({ ...priceRange, min: Number(e.target.value) })}
                        placeholder="الحد الأدنى"
                        className="w-full px-3 py-1 bg-white/10 rounded-lg text-black"
                      />
                      <span>-</span>
                      <input
                        type="number"
                        value={priceRange.max}
                        onChange={(e) => setPriceRange({ ...priceRange, max: Number(e.target.value) })}
                        placeholder="الحد الأعلى"
                        className="w-full px-3 py-1 bg-white/10 rounded-lg text-black"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Results Count & Product Grid */}
        <div className="mb-6">
          <p className="text-gray-400">
            {language === 'ar' ? `عرض ${products.length} منتج` : 
             language === 'fr' ? `Affichage de ${products.length} produits` : 
             language === 'zh' ? `显示 ${products.length} 个产品` : 
             `Showing ${products.length} products`}
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Shop;
