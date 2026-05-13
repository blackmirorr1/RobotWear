import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaUser } from 'react-icons/fa';

const ReviewCard = ({ review }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      className="glass-card p-4"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-robot-primary to-robot-secondary flex items-center justify-center">
          <FaUser className="text-white" />
        </div>
        <div>
          <p className="font-semibold">{review.user}</p>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={`text-sm ${
                  i < review.rating ? 'text-yellow-500' : 'text-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="text-gray-300">{review.comment}</p>
      <p className="text-xs text-gray-500 mt-2">
        {new Date(review.created_at).toLocaleDateString('ar-EG')}
      </p>
    </motion.div>
  );
};

export default ReviewCard;