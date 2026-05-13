import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { FaBox, FaHeart, FaStar, FaUser, FaChartLine, FaShoppingBag, FaDollarSign, FaUsers } from 'react-icons/fa';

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

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    orders: 24,
    favorites: 12,
    reviews: 8,
    spent: 1249.99,
  });

  const recentOrders = [
    { id: 'ORD-001', date: '2024-01-15', total: 149.99, status: 'delivered' },
    { id: 'ORD-002', date: '2024-01-10', total: 89.99, status: 'shipped' },
    { id: 'ORD-003', date: '2024-01-05', total: 199.99, status: 'processing' },
  ];

  const getStatusColor = (status) => {
    const colors = {
      delivered: 'text-green-500 bg-green-500/20',
      shipped: 'text-blue-500 bg-blue-500/20',
      processing: 'text-yellow-500 bg-yellow-500/20',
    };
    return colors[status] || 'text-gray-500 bg-gray-500/20';
  };

  const getStatusText = (status) => {
    const texts = {
      delivered: 'تم التوصيل',
      shipped: 'تم الشحن',
      processing: 'قيد المعالجة',
    };
    return texts[status] || status;
  };

  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] bg-clip-text text-transparent">
            مرحباً، {user?.name || 'عزيزي المستخدم'} 👋
          </h1>
          <p className="text-gray-400 mt-2">إليك ملخص نشاطك على RobotWear</p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { icon: FaShoppingBag, label: 'الطلبات', value: stats.orders, color: '#8B5CF6' },
            { icon: FaHeart, label: 'المفضلة', value: stats.favorites, color: '#EC4899' },
            { icon: FaStar, label: 'التقييمات', value: stats.reviews, color: '#F59E0B' },
            { icon: FaDollarSign, label: 'المصروف', value: `$${stats.spent}`, color: '#10B981' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="glass-card p-4 text-center"
            >
              <stat.icon className="text-3xl mx-auto mb-2" style={{ color: stat.color }} />
              <p className="text-2xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="glass-card p-6"
          >
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FaBox className="text-[#8B5CF6]" />
              أحدث الطلبات
            </h2>
            <div className="space-y-3">
              {recentOrders.map((order, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-white/5 rounded-lg hover:bg-white/10 transition">
                  <div>
                    <p className="font-semibold">{order.id}</p>
                    <p className="text-xs text-gray-400">{order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#8B5CF6]">${order.total}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Activity Chart (Mock) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="glass-card p-6"
          >
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FaChartLine className="text-[#8B5CF6]" />
              النشاط الشهري
            </h2>
            <div className="space-y-3">
              {['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'].map((month, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{month}</span>
                    <span className="text-[#8B5CF6]">{Math.floor(Math.random() * 500 + 100)} $</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.random() * 80 + 20}%` }}
                      transition={{ type: "spring", stiffness: 100, damping: 15 }}
                      className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 100, damping: 15 }}
          className="mt-8 glass-card p-6"
        >
          <h2 className="text-xl font-bold mb-4">منتجات قد تعجبك</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition">
                <p className="font-semibold">منتج مميز {i}</p>
                <p className="text-sm text-gray-400">تصميم حصري لروبوتك</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;