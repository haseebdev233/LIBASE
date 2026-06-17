import { create } from 'zustand';

const toastTimers = new Map();

const useUIStore = create((set) => ({
  isMobileMenuOpen: false,
  isCartOpen: false,
  isSearchOpen: false,
  
  openMobileMenu: () => set({ isMobileMenuOpen: true }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  toggleMobileMenu: () => set((s) => ({ isMobileMenuOpen: !s.isMobileMenuOpen })),
  
  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
  toggleCart: () => set((s) => ({ isCartOpen: !s.isCartOpen })),
  
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
  toggleSearch: () => set((s) => ({ isSearchOpen: !s.isSearchOpen })),
  
  // Toast notifications
  toasts: [],
  addToast: (message, type = 'success', options = {}) => {
    const { duration = 5000 } = options;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    set((s) => ({
      toasts: [...s.toasts, { id, message, type, duration }],
    }));

    const timeoutId = setTimeout(() => {
      set((s) => ({
        toasts: s.toasts.filter(t => t.id !== id),
      }));
      toastTimers.delete(id);
    }, duration);

    toastTimers.set(id, timeoutId);
  },
  removeToast: (id) => {
    const timeoutId = toastTimers.get(id);
    if (timeoutId) {
      clearTimeout(timeoutId);
      toastTimers.delete(id);
    }

    set((s) => ({
      toasts: s.toasts.filter(t => t.id !== id),
    }));
  },
}));

export default useUIStore;
