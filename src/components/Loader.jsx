import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot } from 'react-icons/fa';

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-robot-dark/90 backdrop-blur-sm flex items-center justify-center z-50">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 360],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="text-center"
      >
        <FaRobot className="text-6xl text-robot-light mx-auto mb-4" />
        <motion.div
          animate={{
            opacity: [1, 0.5, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="text-xl font-semibold gradient-text"
        >
          جاري التحميل...
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Loader;