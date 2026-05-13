import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { 
  FaRobot, FaMicrochip, FaUserShield, FaThermometerHalf, 
  FaTint, FaCrosshairs, FaCrown, FaShoppingCart, 
  FaArrowLeft, FaArrowRight, FaCogs, FaTags, FaEnvelope, FaPhone, FaMapMarkerAlt
} from 'react-icons/fa';

const Home = () => {
  const { language, t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('personal'); 
  
  // 🔮 1. نظام محاكاة الـ 3D الحركي التفاعلي مع الـ Scroll والماوس (Quantum Depth)
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  
  // حركات دوران حادة جداً وميكانيكية تلغي الملل تماماً من الواجهة
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [15, -10, 5]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [-20, 15, -5]);
  const scaleHero = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.08, 0.95]);
  const skewX = useTransform(scrollYProgress, [0, 1], [2, -2]);

  // تأثير جدار الإضاءة المتنفسة (Live Pulsing Background Engine)
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.9, 0.4]);

  const robotData = {
    personal: {
      name: "PERSONAL & LIFESTYLE ROBOT APPAREL",
      image: "unsplash.com", 
      specs: [
        { part: language === 'ar' ? "سترة الجسد العلوي / Lifestyle Smart Jacket" : "Lifestyle Smart Jacket", desc: language === 'ar' ? "جاكيت كاجوال عصري مصمم بقصّة مريحة تناسب الروبوتات المنزلية ومساعدي الاستقبال، منسوج من ألياف ناعمة ومضادة للكهرباء الساكنة." : "Premium casual-cut jacket tailored for domestic assistants and hospitality robots, using anti-static textile technologies.", status: "LIFESTYLE FIT" },
        { part: language === 'ar' ? "أكمام المفاصل المرنة / Flexible Joint Sleeves" : "Flexible Joint Sleeves", desc: language === 'ar' ? "أقمشة مرنة مخصصة لمفاصل الذراع والمعصم، تسمح للروبوت بالحركة الطبيعية داخل المنزل دون قيود." : "High-mobility knit fabric covering arm actuators, allowing smooth organic movement for home tasks.", status: "ULTRA COMFORT" }
      ],
      chip: { id: "RW-CHIP-77P-LIFESTYLE", status: "ACTIVE // TRANSMITTING", features: language === 'ar' ? ["تتبع موقع GPS اللحظي عبر تطبيق الهاتف للأفراد", "بث مشفر للتعريف الشخصي وتأكيد ملكية الروبوت (UID)"] : ["Real-time GPS Tracking via App", "Encrypted Identity Validation"] }
    },
    industrial: {
      name: "INDUSTRIAL & PROFESSIONAL APPAREL",
      image: "unsplash.com", 
      specs: [
        { part: language === 'ar' ? "مآزر وأكمام خطوط الإنتاج / Factory Sleeve" : "Heavy-Duty Factory Sleeve", desc: language === 'ar' ? "قميص حماية مخصص للمصانع، مقاوم لدرجات الحرارة المرتفعة المنبعثة من الماكينات حتى 1200°C لحماية محركات الروبوت." : "Heat-shielded sleeve fabric rated for 1200°C protecting robot servos from production line ambient heat.", status: "INDUSTRIAL READY" },
        { part: language === 'ar' ? "كسوة المفاصل المعزولة / Fluid-Isolated Covers" : "Fluid-Isolated Joint Covers", desc: language === 'ar' ? "كسوة عازلة ومقاومة تماماً للمياه والزيوت الصناعية بمعيار IP69K لحماية الروبوت أثناء عمليات التطهير." : "IP69K sealed textile sleeve safeguarding mechanical joints from high-pressure water sprays.", status: "FLUID ISOLATED" }
      ],
      chip: { id: "RW-CHIP-99X-INDUSTRIAL", status: "ONLINE // SECURE", features: language === 'ar' ? ["رصد وتتبع حركة الروبوت داخل شبكة المصنع", "نظام الاسترداد السريع والتحكم عن بعد عند الطوارئ"] : ["Intra-factory Fleet Tracking", "Emergency Telemetry Recovery Protocol"] }
    }
  };

  const activeRobot = robotData[activeTab];

  return (
    <div ref={targetRef} className="min-h-screen text-white pt-24 overflow-hidden relative" style={{ backgroundColor: '#050816' }}>
      
      {/* 🟢 2. شبكة نيون حية ثورية متوهجة بالكامل ومتحركة (The Breathing Matrix Grid) */}
      <motion.div 
        style={{ opacity: glowOpacity, transform: "translateZ(0)", willChange: "opacity" }} 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(6,182,212,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(139,92,246,0.12)_1px,transparent_1px)] bg-[size:45px_45px] z-0" 
      />
      
      {/* هالات ضوئية نيون عملاقة وحية (Quantum HSL Glow Spheres) بتأثير النبض السريع */}
      <div className="absolute top-10 left-[-5%] w-[500px] h-[500px] rounded-full blur-[160px] animate-pulse pointer-events-none z-0" style={{ backgroundColor: 'hsla(188, 92%, 43%, 0.08)', animationDuration: '3s' }} />
      <div className="absolute bottom-20 right-[-5%] w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none z-0" style={{ backgroundColor: 'hsla(268, 86%, 57%, 0.06)' }} />

      {/* --- SECTION 1: HERO CONTAINER (Bento Matrix Layout) --- */}
      <section className="container mx-auto px-6 py-12 md:py-20 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* نصوص نيون مضيئة ومؤطرة بشاشات الرصد التقنية */}
        <motion.div
          style={{ scale: scaleHero, skewX, willChange: "transform" }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 text-[#06B6D4] text-[10px] font-mono tracking-widest uppercase border border-[#06B6D4] bg-[#06B6D4]/10 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <FaCogs className="animate-spin text-xs" style={{ animationDuration: '2s' }} /> // FUTURE SAAS MOTION ENGINE v7.4
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]" style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)" }}>
            {language === 'ar' ? "ألبس روبوتك بأحدث التصاميم" : (t('home.title') || "Dress Your Robot")}
          </h1>
          
          <p className="text-gray-400 text-sm font-sans max-w-lg leading-relaxed border-l-2 border-[#8B5CF6] pl-4">
            {language === 'ar' ? "أكثر من 1000 عميل يثقون في براند ملابس الروبوتات والدرونات التخصصية للأفراد والشركات والمصانع." : (t('home.subtitle') || "Trust RobotWear Matrix")}
          </p>
          
          <div className="flex flex-wrap gap-4 font-mono text-xs pt-4">
            <Link to="/shop">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px #06B6D4", backgroundColor: "rgba(6,182,212,0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-[#06B6D4]/5 border-2 border-[#06B6D4] text-[#06B6D4] font-black uppercase transition-all tracking-widest" 
              >
                <span className="flex items-center gap-2">
                  {t('home.shopNow') || 'تسوق الآن'} 
                  {language === 'ar' ? <FaArrowLeft /> : <FaArrowRight />}
                </span>
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* ⚡ 3. كارت الـ Hero الزجاجي العالي المتفاعل والمتحرك حركياً (Ausdata Depth Matrix Element) */}
        <motion.div
          style={{ 
            rotateX, 
            rotateY, 
            transformStyle: 'preserve-3d',
            willChange: 'transform',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
            borderColor: 'rgba(6, 182, 212, 0.3)',
            backdropFilter: 'blur(15px)',
            boxShadow: '0 0 40px rgba(6, 182, 212, 0.1), inset 0 0 20px rgba(255,255,255,0.02)'
          }}
          className="relative p-4 border-2 rounded-none transition-shadow duration-300 hover:shadow-[0_0_50px_rgba(6,182,212,0.25)] group"
        >
          {/* تأثير خط الليزر الحارق الوميضي (Scanner Laser Line) الصاعد والهابط تلقائياً */}
          <div className="absolute left-0 w-full h-[3px] bg-[#06B6D4] shadow-[0_0_15px_#06B6D4,0_0_30px_#06B6D4] opacity-90 z-20 pointer-events-none" style={{ top: '10%', animation: 'scan 3.5s ease-in-out infinite' }} />
          <img src={activeRobot.image} alt="Robot Apparel Cover" className="w-full h-[400px] object-cover filter contrast-125 brightness-90 saturate-110 group-hover:scale-[1.02] transition-transform duration-500" />
        </motion.div>
      </section>

      {/* --- SECTION 2: LIVE Blueprints (Uneven Bento Grid) --- */}
      <section className="py-24 border-t border-b font-mono relative z-10" style={{ backgroundColor: '#02040A', borderColor: 'rgba(255,255,255,0.05)' }}>
        <div className="container mx-auto px-6">
          
          <div className="text-center mb-16">
            <span className="text-[#06B6D4] text-xs font-bold tracking-widest block mb-2">// BRAND MATRIX INTERFACE</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white">
              {language === 'ar' ? "أزياء الروبوتات المخصصة: للأفراد والمصانع" : "Tailored Robot Apparel: Personal & Industrial"}
            </h2>
          </div>

          <div className="flex justify-center gap-4 mb-16">
            {['personal', 'industrial'].map((key) => (
              <motion.button
                key={key}
                onClick={() => setActiveTab(key)}
                whileHover={{ scale: 1.05, borderColor: '#06B6D4' }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2.5 border text-xs tracking-widest uppercase transition-all"
                style={{ 
                  backgroundColor: activeTab === key ? 'rgba(6,182,212,0.15)' : 'rgba(255,255,255,0.01)',
                  borderColor: activeTab === key ? '#06B6D4' : 'rgba(255,255,255,0.08)',
                  color: activeTab === key ? '#06B6D4' : '#94a3b8',
                  boxShadow: activeTab === key ? '0 0 20px rgba(6,182,212,0.2)' : 'none'
                }}
              >
                [ {key === 'personal' ? (language === 'ar' ? 'الاستخدام الشخصي والمنزلي' : 'Personal & Lifestyle') : (language === 'ar' ? 'الاستخدام المهني والصناعي' : 'Industrial & Professional')} ]
              </motion.button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* كارت العرض النيوني المضيء */}
            <div className="relative p-2 border border-white/10 bg-[#080C14] shadow-[0_0_30px_rgba(139,92,246,0.05)]">
              <div className="absolute top-4 right-4 text-[#06B6D4] animate-pulse flex items-center gap-1.5 text-[10px] bg-black/80 px-2 py-0.5 border border-[#06B6D4]/30">
                <FaCrosshairs /> <span>QUANTUM_RENDER_CONNECTED</span>
              </div>
              <img src={activeRobot.image} alt={activeRobot.name} className="w-full h-[450px] object-cover filter contrast-125 brightness-90 border border-white/5" />
            </div>

            {/* مواصفات الملابس هندسياً مع الوميض الخفيف */}
            <div className="space-y-6">
              <div className="space-y-4">
                {activeRobot.specs.map((spec, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.05 }}
                    whileHover={{ borderLeftColor: '#06B6D4', backgroundColor: 'rgba(255,255,255,0.02)' }}
                    className="p-4 border-l-2 border-white/5 bg-[#05070E] transition-all"
                    style={{ borderRight: '1px solid rgba(255,255,255,0.03)', borderTop: '1px solid rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.03)' }}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white font-bold text-xs tracking-wide">&gt; {spec.part}</span>
                      <span className="text-[9px] px-2 py-0.5 text-[#06B6D4] border border-[#06B6D4]/30 bg-[#06B6D4]/5 tracking-widest font-bold">{spec.status}</span>
                    </div>
                    <p className="text-gray-400 text-xs font-sans pl-2 leading-relaxed mt-1.5">{spec.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* رقاقة التتبع الكهرومغناطيسية الذكية الفخمة ضد السرقة */}
              <div className="p-5 border-2 bg-[#02050A]" style={{ borderColor: 'rgba(6,182,212,0.3)', boxShadow: '0 0 25px rgba(6,182,212,0.08)' }}>
                <div className="flex items-center gap-2 mb-4 text-[#06B6D4] text-xs font-bold tracking-widest">
                  <FaMicrochip className="animate-pulse text-sm" /> <span>// ANTI-THEFT SMART CHIP SYSTEM ACTIVE:</span>
                </div>
                <div className="text-[11px] space-y-2 text-gray-400 font-mono">
                  <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-gray-600">CHIP TELEMETRY ID:</span><span className="text-white font-bold">{activeRobot.chip.id}</span></div>
                  <div className="flex justify-between border-b border-white/5 pb-1"><span className="text-gray-600">LINK STATUS:</span><span className="text-green-400 font-bold animate-pulse tracking-wider">{activeRobot.chip.status}</span></div>
                  <div className="pt-1">
                    <span className="text-gray-600 block mb-1">CHIP MODULAR CAPABILITIES:</span>
                    <ul className="list-disc pl-5 text-[10px] font-sans space-y-1 text-gray-400">
                      {activeRobot.chip.features.map((feat, idx) => <li key={idx} className="hover:text-white transition-colors duration-150">{feat}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: THE BENTO FEATURE GRID (أسرار واجهة Ausdata لتقسيم الجداول) --- */}
      <section className="container mx-auto px-6 py-24 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#8B5CF6] text-xs font-bold tracking-widest block mb-2">// ADVANCED PRODUCT CORE</span>
          <h2 className="text-2xl font-mono uppercase tracking-widest text-[#06B6D4]">
            {t('home.features') || 'لماذا تختار RobotWear؟'}
          </h2>
        </div>

        {/* تقسيم الـ Bento Grid الغير متساوي لإعطاء مظهر فخم ومتحرك */}
        <div className="grid md:grid-cols-3 gap-6 font-mono">
          {[
            { title: language === 'ar' ? "ملابس مخصصة للبراند" : "Custom Branding", desc: language === 'ar' ? "إمكانية تفصيل وحياكة الملابس بشعار وهوية شركتك أو براند مخصص حسب الطلب للروبوت الشخصي والمهني." : "Tailored apparel matching your corporation identity and customized brand aesthetic preferences.", span: "md:col-span-1", glow: "hover:shadow-[0_0_20px_rgba(139,92,246,0.15)]" },
            { title: language === 'ar' ? "حماية الأجهزة الحيوية والمفاصل المعقدة" : "Actuator Shielding Matrix", desc: language === 'ar' ? "حماية فائقة للمحركات والحساسات والكاميرات من الزيوت، الأتربة، والمياه بمعايير هندسية معملية مشددة دون التأثير على زوايا الدوران الميكانيكية للتروس." : "Advanced technical textiles preventing liquid grease, dust, and dynamic hardware abrasions on complex motor hinges.", span: "md:col-span-2", glow: "hover:shadow-[0_0_25px_rgba(6,182,212,0.15)]" },
            { title: language === 'ar' ? "الرقاقة والشرائح الذكية السيبرانية المدمجة لحماية الملاك" : "Embedded Quantum Microchips Protection", desc: language === 'ar' ? "تأمين شامل للروبوتات الشخصية والصناعية ضد السرقة وتتبع الموقع الجغرافي اللحظي وحفظ الملكية عبر موجات البث المشفر لتلافي حوادث الفقدان أو التلف الميكانيكي أينما ذهبت." : "Integrated GPS and hardware identification links tracking robot physical status globally via autonomic secure telemetry encryption.", span: "md:col-span-3", glow: "hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]" }
          ].map((feat, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              whileHover={{ y: -5, borderColor: '#06B6D4' }}
              className={`p-6 border bg-[#080B14]/70 backdrop-blur-md transition-all duration-300 ${feat.span} ${feat.glow}`}
              style={{ borderColor: 'rgba(255,255,255,0.04)' }}
            >
              <h3 className="text-sm font-bold text-white mb-2 tracking-tight">&gt; {feat.title}</h3>
              <p className="text-xs text-gray-400 font-sans leading-relaxed mt-2">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- تذييل الصفحة الفخم والكامل لـ Ausdata AI (Futuristic Cyber Footer) --- */}
      <footer className="border-t text-gray-400 py-16 font-mono text-xs relative z-10" style={{ backgroundColor: '#02040A', borderColor: 'rgba(255,255,255,0.05)' }}>
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-tight uppercase">Robot<span className="text-[#06B6D4]">Wear</span></h3>
            <p className="text-gray-500 font-sans text-xs leading-relaxed">
              {language === 'ar' ? 'البراند العالمي الأول لابتكار وحياكة حزم الأزياء التخصصية لذكاء الروبوتات والآلات والدرونات للأفراد والمؤسسات.' : 'The world premier technical apparel brand delivering customized smart clothing matrices for robotics.'}
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">// SYSTEM LINKS</h4>
            <ul className="space-y-1.5 text-gray-500">
              <li><Link to="/shop" className="hover:text-[#06B6D4] transition">&gt; {t('nav.products') || 'المنتجات'}</Link></li>
              <li><Link to="/cart" className="hover:text-[#06B6D4] transition">&gt; {t('nav.cart') || 'السلة'}</Link></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">// TERMINAL STATS</h4>
            <ul className="space-y-1.5 text-[11px]">
              <li>SECURE LINK: <span className="text-[#06B6D4]">SSL_ACTIVE</span></li>
              <li>GEO_LOCATION: <span className="text-white font-bold">GLOBAL DELIVERY</span></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-white font-bold text-xs uppercase tracking-wider">// CONTACT OVERVIEW</h4>
            <ul className="space-y-2 text-gray-500 font-sans text-xs">
              <li className="flex items-center gap-2"><FaEnvelope className="text-[#06B6D4]" /> <span className="font-mono">support@robotwear.com</span></li>
              <li className="flex items-center gap-2"><FaPhone className="text-[#06B6D4]" /> <span className="font-mono">+20 100 000 0000</span></li>
              <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-[#06B6D4]" /> <span>Egypt Core Terminal</span></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 border-t mt-12 pt-6 text-center text-gray-600 font-sans text-[11px]" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
          &copy; {new Date().getFullYear()} ROBOTWEAR TERMINAL. ALL ENCRYPTED DATA RIGHTS RESERVED.
        </div>
      </footer>

      {/* حياكة حركة الـ Scanner الأوتوماتيكية بالـ CSS لمنع أي أخطاء ترحيل في السريان */}
      <style>{`
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>

    </div>
  );
};

export default Home;
