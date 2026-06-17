import { create } from 'zustand';

const useCartStore = create((set, get) => ({
  items: [],
  
  addItem: (product, size, color, quantity = 1) => {
    const items = get().items;
    const existingIndex = items.findIndex(
      item => (item.product.id === product.id || item.product._id === product._id) && item.size === size && item.color === color
    );
    
    if (existingIndex > -1) {
      const newItems = [...items];
      newItems[existingIndex].quantity += quantity;
      set({ items: newItems });
    } else {
      set({ items: [...items, { product, size, color, quantity }] });
    }
  },
  
  removeItem: (index) => {
    set({ items: get().items.filter((_, i) => i !== index) });
  },
  
  updateQuantity: (index, quantity) => {
    if (quantity < 1) return;
    const newItems = [...get().items];
    newItems[index].quantity = quantity;
    set({ items: newItems });
  },
  
  clearCart: () => set({ items: [] }),
  
  getTotal: () => {
    return get().items.reduce((sum, item) => {
      const price = item.product.discountPrice || item.product.price;
      return sum + price * item.quantity;
    }, 0);
  },
  
  getItemCount: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },

  appliedCoupon: null,
  discountAmount: 0,
  
  applyCoupon: (coupon, discountAmount) => {
    set({ appliedCoupon: coupon, discountAmount });
  },
  
  removeCoupon: () => {
    set({ appliedCoupon: null, discountAmount: 0 });
  },

  getFinalTotal: () => {
    const total = get().getTotal();
    const discountAmount = get().discountAmount;
    return Math.max(0, total - discountAmount);
  },
}));

export default useCartStore;
