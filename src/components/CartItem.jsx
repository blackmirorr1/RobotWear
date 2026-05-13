import React from 'react';
import { motion } from 'framer-motion';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      className="glass-card p-4 flex items-center gap-4"
    >
      <div className="w-24 h-24 rounded-lg overflow-hidden bg-gradient-to-br from-robot-primary to-robot-secondary flex-shrink-0">
        {item.image ? (
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/50">
            No img
          </div>
        )}
      </div>

      <div className="flex-grow">
        <h3 className="font-semibold text-lg">{item.name}</h3>
        <p className="text-robot-light">${item.price}</p>
        {item.customText && (
          <p className="text-sm text-gray-400">نص مخصص: {item.customText}</p>
        )}
        {item.robotModel && (
          <p className="text-xs text-gray-500">لـ: {item.robotModel.model_name}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            className="p-1 rounded-lg hover:bg-white/10 transition"
          >
            <FaMinus size={12} />
          </button>
          <span className="w-8 text-center">{item.quantity}</span>
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="p-1 rounded-lg hover:bg-white/10 transition"
          >
            <FaPlus size={12} />
          </button>
        </div>
        <button
          onClick={() => onRemove(item.id)}
          className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition"
        >
          <FaTrash />
        </button>
      </div>

      <div className="text-right min-w-[80px]">
        <p className="font-bold gradient-text">${(item.price * item.quantity).toFixed(2)}</p>
      </div>
    </motion.div>
  );
};

export default CartItem;