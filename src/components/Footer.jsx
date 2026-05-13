import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaRobot, FaGithub, FaTwitter, FaLinkedin, FaEnvelope, FaPhone, FaMapMarker, FaPaperPlane } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      toast.success('تم الاشتراك في النشرة البريدية! 📧');
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#1E1B2E]/80 backdrop-blur-lg border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaRobot className="text-2xl text-[#8B5CF6]" />
              <span className="text-xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
                RobotWears
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              نقدم ملابس عالية الجودة ومخصصة للروبوتات، مع أحدث التقنيات وأفضل الخامات.
              حول روبوتك إلى تحفة فنية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop" className="text-gray-400 hover:text-[#8B5CF6] transition">المنتجات</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-[#8B5CF6] transition">عن الشركة</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-[#8B5CF6] transition">اتصل بنا</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-[#8B5CF6] transition">الأسئلة الشائعة</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-white mb-4">معلومات الاتصال</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-[#8B5CF6]" />
                <span>support@robotwears.com</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-[#8B5CF6]" />
                <span>+1 234 567 890</span>
              </li>
              <li className="flex items-center gap-3">
                <FaMapMarker className="text-[#8B5CF6]" />
                <span>القاهرة، مصر</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-white mb-4">النشرة البريدية</h3>
            <p className="text-gray-400 text-sm mb-3">اشترك لتحصل على أحدث العروض</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="بريدك الإلكتروني"
                className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:border-[#8B5CF6] text-sm"
                required
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-3 py-2 bg-gradient-to-r from-[#6D28D9] to-[#4C1D95] rounded-lg"
              >
                <FaPaperPlane />
              </motion.button>
            </form>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-[#8B5CF6] transition text-xl">
                <FaGithub />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#8B5CF6] transition text-xl">
                <FaTwitter />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#8B5CF6] transition text-xl">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2026 RobotWears. جميع الحقوق محفوظة. تصميم وتطوير بإتقان.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;