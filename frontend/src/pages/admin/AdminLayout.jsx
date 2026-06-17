import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Tag, ArrowLeft, Menu, LogOut, Shield } from 'lucide-react';
import { useState } from 'react';
import useAdminAuthStore from '../../store/adminAuthStore';
import AdminAuth from './AdminAuth';
import styles from './AdminLayout.module.css';

const navItems = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
  { name: 'Products', path: '/admin/products', icon: Package },
  { name: 'Orders', path: '/admin/orders', icon: ShoppingCart },
  { name: 'Coupons', path: '/admin/coupons', icon: Tag },
];

const pageTitles = {
  '/admin': 'Dashboard',
  '/admin/products': 'Products',
  '/admin/orders': 'Orders',
  '/admin/coupons': 'Coupons',
};

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, adminName, adminId, logout } = useAdminAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <AdminAuth />;
  }

  const currentTitle = pageTitles[location.pathname] || 'Admin';

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  const handleNavClick = () => {
    setSidebarOpen(false);
  };

  return (
    <div className={styles.adminRoot}>
      {/* Sidebar Navigation */}
      <aside className={`${styles.adminSidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarHeaderContainer}>
          <Link to="/admin" className={styles.sidebarLogo}>
            <div className={styles.logoIconBox}>L</div>
            <div>
              <div className={styles.logoText}>LIBASÉ</div>
              <p className={styles.logoSubtext}>Admin Panel</p>
            </div>
          </Link>
        </div>

        <nav className={styles.navigationMenu}>
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={handleNavClick}
              className={({ isActive }) => `${styles.navigationLink} ${isActive ? styles.navigationActive : ''}`}
            >
              <item.icon size={20} className={styles.navigationIcon} />
              <span className={styles.navigationLabel}>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <Link to="/" className={styles.backButton} onClick={handleNavClick}>
            <ArrowLeft size={16} className={styles.backIcon} />
            <span className={styles.backText}>Back to Store</span>
          </Link>
        </div>
      </aside>

      {/* Backdrop for Mobile */}
      {sidebarOpen && (
        <div className={styles.sidebarBackdrop} onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content Area */}
      <main className={styles.adminMain}>
        {/* Top Header Bar */}
        <header className={styles.adminHeader}>
          <div className={styles.headerLeftContent}>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={styles.mobileMenuButton}
              aria-label="Toggle sidebar"
            >
              <Menu size={24} />
            </button>
            <h2 className={styles.pageTitle}>{currentTitle}</h2>
          </div>

          <div className={styles.headerRightContent}>
            <div className={styles.adminUserInfo}>
              <div className={styles.userInitial}>
                {adminName.charAt(0).toUpperCase()}
              </div>
              <div className={styles.userDetails}>
                <p className={styles.userName}>{adminName}</p>
                <p className={styles.userRole}>
                  <Shield size={10} />
                  {adminId}
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className={styles.logoutButton}
              title="Logout"
            >
              <LogOut size={18} />
              <span className={styles.logoutText}>Logout</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className={styles.contentArea}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
