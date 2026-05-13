import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext'; // استيراد سياق اللغة المخصص للمشروع
import { FaRobot, FaUser, FaEnvelope, FaLock } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Register = () => {
  const { t, language } = useLanguage(); // جلب متغير اللغة والدالة t
  const { register } = useAuth();
  const navigate = useNavigate();

  // ضبط مسميات الحقول لتتطابق مع Django Serializer الجديد لمنع خطأ 400
  const [formData, setFormData] = useState({
    name: '', 
    email: '', 
    password: '', 
    password2: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // التحقق من تطابق كلمتي المرور مع دعم اللغات
    if (formData.password !== formData.password2) {
      toast.error(
        language === 'ar' ? 'كلمتا المرور غير متطابقتين' : 
        language === 'fr' ? 'Les mots de passe ne correspondent pas' : 
        language === 'zh' ? '密码不匹配' : 
        'Passwords do not match'
      );
      return;
    }
    
    setLoading(true);
    // إرسال البيانات المحدثة والمطابقة للسيرفر بنجاح
    const success = await register(formData);
    setLoading(false);
    if (success) navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 max-w-md w-full"
      >
        <div className="text-center mb-8">
          <FaRobot className="text-5xl text-[#8B5CF6] mx-auto mb-4" />
          <h2 className="text-3xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
            {t('nav.register')}
          </h2>
          <p className="text-gray-400 mt-2">
            {language === 'ar' ? 'انضم إلى مجتمع RobotWear' : 
             language === 'fr' ? 'Rejoignez la communauté RobotWear' : 
             language === 'zh' ? '加入 RobotWear 社区' : 
             'Join RobotWear Community'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              <FaUser className={`${language === 'ar' ? 'ml-2' : 'mr-2'} inline`} />
              {t('contact.name')} *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-[#8B5CF6] transition text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              <FaEnvelope className={`${language === 'ar' ? 'ml-2' : 'mr-2'} inline`} />
              {t('contact.email')} *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-[#8B5CF6] transition text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              <FaLock className={`${language === 'ar' ? 'ml-2' : 'mr-2'} inline`} />
              {language === 'ar' ? 'كلمة المرور' : language === 'fr' ? 'Mot de passe' : language === 'zh' ? '密码' : 'Password'} *
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-[#8B5CF6] transition text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              <FaLock className={`${language === 'ar' ? 'ml-2' : 'mr-2'} inline`} />
              {language === 'ar' ? 'تأكيد كلمة المرور' : language === 'fr' ? 'Confirmer le mot de passe' : language === 'zh' ? '确认密码' : 'Confirm Password'} *
            </label>
            <input
              type="password"
              required
              value={formData.password2}
              onChange={(e) => setFormData({ ...formData, password2: e.target.value })}
              className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-[#8B5CF6] transition text-white"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-[#6D28D9] to-[#4C1D95] text-white rounded-lg font-semibold disabled:opacity-50 transition"
          >
            {loading ? (
              language === 'ar' ? 'جاري إنشاء الحساب...' : 'Creating account...'
            ) : t('nav.register')}
          </motion.button>
        </form>

        <p className="text-center mt-6 text-gray-400">
          {language === 'ar' ? 'لديك حساب بالفعل؟ ' : 
           language === 'fr' ? 'Déjà un compte? ' : 
           language === 'zh' ? '已有账户？ ' : 
           'Already have an account? '}
          <Link to="/login" className="text-[#8B5CF6] hover:underline font-medium">
            {t('nav.login')}
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
