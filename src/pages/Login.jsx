import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { FaRobot, FaUser, FaLock } from 'react-icons/fa';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { t, language } = useLanguage(); // جلب متغير اللغة الحالي لتحديد اتجاه العناصر والنصوص
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // إرسال البيانات للباك إند؛ الفيو المحدث يستقبل الإيميل أو اليوزر نيم تلقائياً
    const success = await login(formData.email, formData.password);
    setLoading(false);
    if (success) navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="glass-card p-8 max-w-md w-full"
      >
        <div className="text-center mb-8">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 1 }} className="inline-block">
            <FaRobot className="text-5xl text-[#8B5CF6] mx-auto mb-4" />
          </motion.div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
            {t('nav.login')}
          </h2>
          <p className="text-gray-400 mt-2">
            {language === 'ar' ? 'سجل الدخول إلى حسابك' : 
             language === 'fr' ? 'Connectez-vous à votre compte' : 
             language === 'zh' ? '登录到您的帐户' : 
             'Log in to your account'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">
              <FaUser className={`${language === 'ar' ? 'ml-2' : 'mr-2'} inline`} />
              {t('contact.email')}
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="admin@robotwear.com"
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-[#8B5CF6] transition text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              <FaLock className={`${language === 'ar' ? 'ml-2' : 'mr-2'} inline`} />
              {language === 'ar' ? 'كلمة المرور' : language === 'fr' ? 'Mot de passe' : language === 'zh' ? '密码' : 'Password'}
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="admin123"
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-[#8B5CF6] transition text-white"
            />
          </div>

          {/* لوحة بيانات حساب المسؤول المترجمة */}
          <div className="bg-blue-500/20 border border-blue-500/40 rounded-lg p-3 text-sm">
            <p className="text-blue-400 font-semibold mb-1">
              {language === 'ar' ? '👑 حساب Admin للتجربة:' : '👑 Test Admin Account:'}
            </p>
            <p className="text-gray-300">Email: <span className="text-white font-mono">admin@robotwear.com</span></p>
            <p className="text-gray-300">Password: <span className="text-white font-mono">admin123</span></p>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-[#6D28D9] to-[#4C1D95] text-white rounded-lg font-semibold disabled:opacity-50 transition"
          >
            {loading ? (
              language === 'ar' ? 'جاري الدخول...' : 'Logging in...'
            ) : t('nav.login')}
          </motion.button>
        </form>

        <p className="text-center mt-6 text-gray-400">
          {language === 'ar' ? 'ليس لديك حساب؟ ' : 
           language === 'fr' ? "Vous n'avez pas de compte? " : 
           language === 'zh' ? '没有账户？ ' : 
           "Don't have an account? "}
          <Link to="/register" className="text-[#8B5CF6] hover:underline font-medium">
            {t('nav.register')}
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
