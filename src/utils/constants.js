export const ROBOT_CATEGORIES = [
  { id: 1, name: 'Industrial', icon: '🏭' },
  { id: 2, name: 'Service', icon: '🤖' },
  { id: 3, name: 'Medical', icon: '🏥' },
  { id: 4, name: 'Educational', icon: '📚' },
];

export const FABRIC_TYPES = [
  { value: 'Cotton', label: 'قطن', price_multiplier: 1 },
  { value: 'Anti-static', label: 'مضاد للكهرباء', price_multiplier: 1.3 },
  { value: 'Heat-resistant', label: 'مقاوم للحرارة', price_multiplier: 1.5 },
  { value: 'Waterproof', label: 'مقاوم للماء', price_multiplier: 1.4 },
];

export const ORDER_STATUS = {
  pending: { label: 'قيد المعالجة', color: 'bg-yellow-500' },
  processing: { label: 'جاري التجهيز', color: 'bg-blue-500' },
  shipped: { label: 'تم الشحن', color: 'bg-purple-500' },
  delivered: { label: 'تم التوصيل', color: 'bg-green-500' },
  cancelled: { label: 'ملغي', color: 'bg-red-500' },
};