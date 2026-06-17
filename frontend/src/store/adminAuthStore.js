import { create } from 'zustand';

const REGISTERED_ADMINS_KEY = 'adminUsers';

// Manager Secret Key — required for sign-up registration
// In production, this should be validated server-side
const MANAGER_SECRET_KEY = 'LIBASE-ADMIN-2026';

// Ensure registered admins key exists
if (!localStorage.getItem(REGISTERED_ADMINS_KEY)) {
  localStorage.setItem(REGISTERED_ADMINS_KEY, JSON.stringify([]));
}

// Migrate from any old auth formats by clearing stale adminAuth that doesn't have adminId
const migrateOldAuth = () => {
  const oldAuth = localStorage.getItem('adminAuth');
  // If adminAuth exists but no adminId stored, clear to force re-login
  if (oldAuth && !localStorage.getItem('adminId')) {
    localStorage.removeItem('adminAuth');
    localStorage.removeItem('adminName');
    localStorage.removeItem('adminEmail');
  }
};

migrateOldAuth();

const getRegisteredAdmins = () => {
  try {
    return JSON.parse(localStorage.getItem(REGISTERED_ADMINS_KEY)) || [];
  } catch {
    return [];
  }
};

// Generate Admin ID like: ADM + 5 uppercase alphanumeric chars
const generateAdminId = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'ADM';
  for (let i = 0; i < 5; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
};

// Validate Admin ID format: starts with ADM, 3-10 alphanumeric chars after
const isValidAdminIdFormat = (id) => {
  return /^ADM[A-Z0-9]{3,10}$/i.test(id);
};

const useAdminAuthStore = create((set) => ({
  isAuthenticated: !!localStorage.getItem('adminAuth') && !!localStorage.getItem('adminId'),
  adminName: localStorage.getItem('adminName') || '',
  adminId: localStorage.getItem('adminId') || '',

  /**
   * Sign up a new admin.
   * @param {string} adminName     — Full name
   * @param {string} password      — Account password (min 8 chars)
   * @param {string} secretKey     — Manager-provided secret key
   * @param {string} [customAdminId] — Optional custom admin ID (e.g. "ADMAHMED")
   * @returns {{ success: boolean, message: string, adminId?: string }}
   */
  signup: (adminName, password, secretKey, customAdminId) => {
    // 1. Validate secret key
    if (!secretKey || secretKey.trim() !== MANAGER_SECRET_KEY) {
      return { success: false, message: 'Invalid Manager Secret Key. Contact your admin manager for access.' };
    }

    // 2. Validate name
    if (!adminName || !adminName.trim()) {
      return { success: false, message: 'Full name is required.' };
    }

    if (adminName.trim().length < 2) {
      return { success: false, message: 'Name must be at least 2 characters.' };
    }

    // 3. Validate password
    if (!password) {
      return { success: false, message: 'Password is required.' };
    }

    if (password.length < 8) {
      return { success: false, message: 'Password must be at least 8 characters.' };
    }

    const admins = getRegisteredAdmins();

    // 4. Determine Admin ID
    let adminId;
    if (customAdminId && customAdminId.trim()) {
      // Normalize: uppercase, prefix with ADM if not already
      adminId = customAdminId.trim().toUpperCase();
      if (!adminId.startsWith('ADM')) {
        adminId = 'ADM' + adminId;
      }

      if (!isValidAdminIdFormat(adminId)) {
        return { success: false, message: 'Admin ID must start with "ADM" followed by 3-10 alphanumeric characters.' };
      }

      // Check uniqueness
      if (admins.some(a => a.adminId === adminId)) {
        return { success: false, message: `Admin ID "${adminId}" is already taken. Choose a different one.` };
      }
    } else {
      // Auto-generate unique ID
      adminId = generateAdminId();
      while (admins.some(a => a.adminId === adminId)) {
        adminId = generateAdminId();
      }
    }

    // 5. Create account
    const newAdmin = { adminId, password, adminName: adminName.trim() };
    admins.push(newAdmin);
    localStorage.setItem(REGISTERED_ADMINS_KEY, JSON.stringify(admins));

    // Return the generated adminId so UI can show it (don't auto-login)
    return { success: true, message: 'Account created successfully!', adminId };
  },

  login: (adminId, password) => {
    if (!adminId || !adminId.trim()) {
      return { success: false, message: 'Admin ID is required.' };
    }
    if (!password) {
      return { success: false, message: 'Password is required.' };
    }

    const admins = getRegisteredAdmins();
    const admin = admins.find(a => a.adminId === adminId.trim().toUpperCase() && a.password === password);

    if (admin) {
      localStorage.setItem('adminAuth', 'true');
      localStorage.setItem('adminName', admin.adminName);
      localStorage.setItem('adminId', admin.adminId);
      set({ isAuthenticated: true, adminName: admin.adminName, adminId: admin.adminId });
      return { success: true };
    }
    return { success: false, message: 'Invalid Admin ID or password.' };
  },

  logout: () => {
    localStorage.removeItem('adminAuth');
    localStorage.removeItem('adminName');
    localStorage.removeItem('adminId');
    set({ isAuthenticated: false, adminName: '', adminId: '' });
  },

  setAdminName: (name) => {
    localStorage.setItem('adminName', name);
    set({ adminName: name });
  },
}));

export default useAdminAuthStore;
