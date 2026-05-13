import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { adminAPI } from '../services/api'; // تأكد من استيراد دوال السيرفر لديك
import { FaCogs, FaEnvelope, FaPhone, FaMapMarkerAlt, FaSave, FaChartBar, FaUserPlus } from 'react-icons/fa';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // حقول حزمة إعدادات التذييل والاتصال
  const [siteSettings, setSiteSettings] = useState({
    email: '',
    phone: '',
    address: '',
    footer_text_ar: '',
    footer_text_en: ''
  });

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      // استدعاء الـ API المشترك الذي قمنا ببنائه في السيرفر سابقاً
      const response = await adminAPI.getStats();
      setStats(response.data);
      if (response.data.site_settings) {
        setSiteSettings(response.data.site_settings);
      }
    } catch (error) {
      toast.error('فشل جلب التقارير الفنية من السيرفر');
    } finally {
      setLoading(false);
    }
  };

  const handleSettingsSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.updateSettings(siteSettings);
      toast.success('تم تحديث بيانات الاتصال والتذييل بنجاح بمشروعك! 🚀');
      fetchAdminData();
    } catch (error) {
      toast.error('فشل تحديث الإعدادات بقاعدة البيانات');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050816] text-[#06B6D4] flex items-center justify-center font-mono text-xs">
        <p className="animate-pulse">// LOADING ADMIN METRICS CONFIGURATION...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white pt-24 px-6 font-mono selection:bg-[#06B6D4] selection:text-black">
      <div className="container mx-auto max-w-6xl space-y-12">
        
        {/* Header */}
        <div>
          <span className="text-[#06B6D4] text-xs block mb-1">// SECURITY CONTROL HUB</span>
          <h1 className="text-3xl font-black uppercase tracking-tight">لوحة تحكم المشرف الرئيسي</h1>
        </div>

        {/* 📊 1. قسم الإحصائيات الفورية (Bento Cards Style) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'إجمالي المنتجات', value: stats?.total_products },
            { label: 'مخزون حرج (<=5)', value: stats?.low_stock_products, color: 'text-orange-500' },
            { label: 'طلبات قيد المعالجة', value: stats?.orders_processing },
            { label: 'إجمالي الأرباح الميكانيكية', value: `$${stats?.total_sales?.toFixed(2)}`, color: 'text-green-400' }
          ].map((card, i) => (
            <div key={i} className="p-5 bg-[#080B14] border border-white/5">
              <span className="text-[11px] text-gray-500 block mb-1 uppercase">{card.label}</span>
              <span className={`text-2xl font-bold ${card.color || 'text-white'}`}>{card.value}</span>
            </div>
          ))}
        </div>

        {/* ⚙️ 2. لوحة تعديل قنوات الاتصال والتذييل (Site Settings Form Terminal) */}
        <div className="p-6 bg-[#080B14] border border-white/5 relative">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent animate-pulse" />
          
          <div className="flex items-center gap-2 text-[#06B6D4] mb-6 text-sm font-bold">
            <FaCogs /> <span>// TERMINAL: UPDATE CONTACT & FOOTER MATRIX</span>
          </div>

          <form onSubmit={handleSettingsSubmit} className="space-y-6 text-xs">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-400 mb-2 uppercase">Email Link Address *</label>
                <input 
                  type="email" 
                  value={siteSettings.email}
                  onChange={(e) => setSiteSettings({...siteSettings, email: e.target.value})}
                  className="w-full px-4 py-2 bg-black/40 border border-white/10 rounded-none text-white focus:outline-none focus:border-[#06B6D4]"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-2 uppercase">Phone Com Terminal *</label>
                <input 
                  type="text" 
                  value={siteSettings.phone}
                  onChange={(e) => setSiteSettings({...siteSettings, phone: e.target.value})}
                  className="w-full px-4 py-2 bg-black/40 border border-white/10 rounded-none text-white focus:outline-none focus:border-[#06B6D4]"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-2 uppercase">Physical Address Node *</label>
                <input 
                  type="text" 
                  value={siteSettings.address}
                  onChange={(e) => setSiteSettings({...siteSettings, address: e.target.value})}
                  className="w-full px-4 py-2 bg-black/40 border border-white/10 rounded-none text-white focus:outline-none focus:border-[#06B6D4]"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-400 mb-2 uppercase">نص التذييل بالعربية (Footer Text AR) *</label>
                <textarea 
                  rows="3"
                  value={siteSettings.footer_text_ar}
                  onChange={(e) => setSiteSettings({...siteSettings, footer_text_ar: e.target.value})}
                  className="w-full px-4 py-2 bg-black/40 border border-white/10 rounded-none text-white focus:outline-none focus:border-[#06B6D4] font-sans"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-2 uppercase">نص التذييل بالإنجليزية (Footer Text EN) *</label>
                <textarea 
                  rows="3"
                  value={siteSettings.footer_text_en}
                  onChange={(e) => setSiteSettings({...siteSettings, footer_text_en: e.target.value})}
                  className="w-full px-4 py-2 bg-black/40 border border-white/10 rounded-none text-white focus:outline-none focus:border-[#06B6D4]"
                />
              </div>
            </div>

            <div className="pt-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="px-6 py-3 bg-transparent border border-[#06B6D4] text-[#06B6D4] hover:bg-[#06B6D4]/10 font-bold uppercase flex items-center gap-2"
              >
                <FaSave />
                <span>حفظ التعديلات في النظام</span>
              </motion.button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
