import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  ar: {
    nav: { home: 'الرئيسية', products: 'المنتجات', contact: 'اتصل بنا', cart: 'السلة', login: 'دخول', register: 'تسجيل', logout: 'خروج', dashboard: 'لوحة التحكم', admin: 'المشرف' },
    home: { title: 'ألبس روبوتك بأحدث التصاميم', subtitle: 'أكثر من 1000 عميل يثقون في RobotWear', shopNow: 'تسوق الآن', joinNow: 'انضم إلينا', features: 'لماذا تختار RobotWear؟' },
    shop: { title: 'متجر RobotWear', subtitle: 'اكتشف أحدث تشكيلات ملابس الروبوتات', search: 'ابحث عن منتج...', filter: 'فلترة', sortDefault: 'ترتيب افتراضي', sortPriceAsc: 'السعر: من الأقل للأعلى', sortPriceDesc: 'السعر: من الأعلى للأقل', sortRating: 'أعلى تقييم' },
    cart: { title: 'سلة التسوق', empty: 'سلتك فارغة', checkout: 'إتمام الشراء', total: 'الإجمالي', shipping: 'الشحن', free: 'مجاني' },
    dashboard: { title: 'لوحة التحكم', welcome: 'مرحباً', orders: 'الطلبات', favorites: 'المفضلة', reviews: 'التقييمات', spent: 'المصروف' },
    admin: { title: 'لوحة تحكم المشرف', addProduct: 'إضافة منتج', editProduct: 'تعديل منتج', deleteProduct: 'حذف منتج', stock: 'المخزون', status: 'الحالة', inStock: 'متوفر', outOfStock: 'غير متوفر' },
    contact: { title: 'تواصل معنا', name: 'الاسم', email: 'البريد الإلكتروني', subject: 'الموضوع', message: 'الرسالة', send: 'إرسال' }
  },
  en: {
    nav: { home: 'Home', products: 'Products', contact: 'Contact', cart: 'Cart', login: 'Login', register: 'Register', logout: 'Logout', dashboard: 'Dashboard', admin: 'Admin' },
    home: { title: 'Dress Your Robot with Latest Designs', subtitle: 'Over 1000 customers trust RobotWear', shopNow: 'Shop Now', joinNow: 'Join Us', features: 'Why Choose RobotWear?' },
    shop: { title: 'RobotWear Store', subtitle: 'Discover the latest robot clothing collections', search: 'Search product...', filter: 'Filter', sortDefault: 'Default', sortPriceAsc: 'Price: Low to High', sortPriceDesc: 'Price: High to Low', sortRating: 'Top Rated' },
    cart: { title: 'Shopping Cart', empty: 'Your cart is empty', checkout: 'Checkout', total: 'Total', shipping: 'Shipping', free: 'Free' },
    dashboard: { title: 'Dashboard', welcome: 'Welcome', orders: 'Orders', favorites: 'Favorites', reviews: 'Reviews', spent: 'Spent' },
    admin: { title: 'Admin Dashboard', addProduct: 'Add Product', editProduct: 'Edit Product', deleteProduct: 'Delete Product', stock: 'Stock', status: 'Status', inStock: 'In Stock', outOfStock: 'Out of Stock' },
    contact: { title: 'Contact Us', name: 'Name', email: 'Email', subject: 'Subject', message: 'Message', send: 'Send' }
  },
  fr: {
    nav: { home: 'Accueil', products: 'Produits', contact: 'Contact', cart: 'Panier', login: 'Connexion', register: 'Inscription', logout: 'Déconnexion', dashboard: 'Tableau de bord', admin: 'Admin' },
    home: { title: 'Habillez votre robot avec les derniers designs', subtitle: 'Plus de 1000 clients font confiance à RobotWear', shopNow: 'Acheter', joinNow: 'Rejoindre', features: 'Pourquoi choisir RobotWear?' },
    shop: { title: 'Boutique RobotWear', subtitle: 'Découvrez les dernières collections', search: 'Rechercher...', filter: 'Filtrer', sortDefault: 'Défaut', sortPriceAsc: 'Prix croissant', sortPriceDesc: 'Prix décroissant', sortRating: 'Mieux notés' },
    cart: { title: 'Panier', empty: 'Votre panier est vide', checkout: 'Commander', total: 'Total', shipping: 'Livraison', free: 'Gratuit' },
    dashboard: { title: 'Tableau de bord', welcome: 'Bienvenue', orders: 'Commandes', favorites: 'Favoris', reviews: 'Avis', spent: 'Dépenses' },
    admin: { title: 'Admin Dashboard', addProduct: 'Ajouter', editProduct: 'Modifier', deleteProduct: 'Supprimer', stock: 'Stock', status: 'Statut', inStock: 'En stock', outOfStock: 'Rupture' },
    contact: { title: 'Contactez-nous', name: 'Nom', email: 'Email', subject: 'Sujet', message: 'Message', send: 'Envoyer' }
  },
  zh: {
    nav: { home: '首页', products: '产品', contact: '联系我们', cart: '购物车', login: '登录', register: '注册', logout: '退出', dashboard: '仪表板', admin: '管理员' },
    home: { title: '为您的机器人穿上最新设计', subtitle: '超过1000名客户信赖RobotWear', shopNow: '立即购买', joinNow: '加入我们', features: '为什么选择RobotWear？' },
    shop: { title: 'RobotWear商店', subtitle: '发现最新的机器人服装系列', search: '搜索产品...', filter: '筛选', sortDefault: '默认', sortPriceAsc: '价格从低到高', sortPriceDesc: '价格从高到低', sortRating: '最高评分' },
    cart: { title: '购物车', empty: '您的购物车是空的', checkout: '结账', total: '总计', shipping: '运费', free: '免费' },
    dashboard: { title: '仪表板', welcome: '欢迎', orders: '订单', favorites: '收藏', reviews: '评价', spent: '消费' },
    admin: { title: '管理仪表板', addProduct: '添加产品', editProduct: '编辑产品', deleteProduct: '删除产品', stock: '库存', status: '状态', inStock: '有货', outOfStock: '缺货' },
    contact: { title: '联系我们', name: '姓名', email: '邮箱', subject: '主题', message: '消息', send: '发送' }
  }
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'ar';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    if (language === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = language;
    }
  }, [language]);

  const t = (key) => {
    const keys = key.split('.');
    let value = translations[language];
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};