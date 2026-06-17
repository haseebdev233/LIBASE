import { create } from 'zustand';

const useWishlistStore = create((set, get) => ({
  items: [],
  
  addItem: (product) => {
    const exists = get().items.find(item => item._id === product._id);
    if (!exists) {
      set({ items: [...get().items, product] });
    }
  },
  
  removeItem: (productId) => {
    set({ items: get().items.filter(item => item._id !== productId) });
  },
  
  toggleItem: (product) => {
    const exists = get().items.find(item => item._id === product._id);
    if (exists) {
      get().removeItem(product._id);
    } else {
      get().addItem(product);
    }
  },
  
  isInWishlist: (productId) => {
    return get().items.some(item => item._id === productId);
  },
  
  getCount: () => get().items.length,
}));

export default useWishlistStore;
