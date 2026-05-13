import React from 'react';
import { FaBox } from 'react-icons/fa';

const Orders = () => {
  return (
    <div className="min-h-screen pt-24 px-4">
      <div className="container mx-auto text-center">
        <FaBox className="text-6xl text-gray-600 mx-auto mb-4" />
        <h1 className="text-3xl font-bold gradient-text mb-4">طلباتي</h1>
        <p className="text-gray-400">لا توجد طلبات حتى الآن</p>
      </div>
    </div>
  );
};

export default Orders;