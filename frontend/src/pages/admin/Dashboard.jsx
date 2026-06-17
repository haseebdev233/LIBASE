import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ShoppingCart, Package, TrendingUp, AlertTriangle } from 'lucide-react';
import axios from 'axios';
import adminStyles from './Admin.module.css';

const statusConfig = {
  pending: { className: adminStyles.statusPending, label: 'Pending' },
  confirmed: { className: adminStyles.statusConfirmed, label: 'Confirmed' },
  shipped: { className: adminStyles.statusShipped, label: 'Shipped' },
  delivered: { className: adminStyles.statusDelivered, label: 'Delivered' },
};

export default function Dashboard() {
  const [dashData, setDashData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const { data } = await axios.get('/api/admin/dashboard');
        setDashData(data);
      } catch (err) {
        console.error('Failed to fetch dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className={adminStyles.page}>
        <div className={adminStyles.emptyState} style={{ padding: '80px 0' }}>
          <div className={adminStyles.emptyStateTitle}>Loading dashboard...</div>
        </div>
      </div>
    );
  }

  const stats = dashData ? [
    { label: 'Revenue', value: `PKR ${(dashData.stats.totalRevenue || 0).toLocaleString()}`, icon: DollarSign, color: '#10B981' },
    { label: 'Orders', value: String(dashData.stats.totalOrders || 0), icon: ShoppingCart, color: '#3B82F6' },
    { label: 'Products', value: String(dashData.stats.totalProducts || 0), icon: Package, color: '#8B5CF6' },
    { label: 'Avg Order', value: `PKR ${(dashData.stats.avgOrder || 0).toLocaleString()}`, icon: TrendingUp, color: '#C9A84C' },
  ] : [];

  const recentOrders = dashData?.recentOrders || [];
  const lowStock = dashData?.lowStock || [];

  return (
    <div className={adminStyles.page}>
      {/* Page Header */}
      <div className={adminStyles.sectionSpacing}>
        <h1 className={adminStyles.heading}>Dashboard</h1>
        <p className={adminStyles.subtext}>Welcome back — here's your store overview (live from MySQL)</p>
      </div>

      {/* Stats Grid */}
      <div className={adminStyles.statsGrid}>
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={adminStyles.glassCard}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span className={adminStyles.statLabel}>{s.label}</span>
              <s.icon size={20} style={{ color: s.color }} />
            </div>
            <p className={adminStyles.statValue}>{s.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className={adminStyles.gridContainer}>
        {/* Recent Orders Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={adminStyles.tableContainer}
        >
          <h3 className={adminStyles.tableHeader}>Recent Orders</h3>
          <div className={adminStyles.tableScroll}>
            <table className={adminStyles.table}>
              <thead>
                <tr>
                  <th className={adminStyles.tableCellHeader}>Order ID</th>
                  <th className={adminStyles.tableCellHeader}>Customer</th>
                  <th className={adminStyles.tableCellHeader}>Total</th>
                  <th className={adminStyles.tableCellHeader}>Status</th>
                  <th className={adminStyles.tableCellHeader}>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.length > 0 ? recentOrders.map(order => (
                  <tr key={order.id || order.orderId} className={adminStyles.tableRow}>
                    <td className={adminStyles.tableCellGold}>{order.orderId}</td>
                    <td className={adminStyles.tableCellBold}>{order.customer?.name || '—'}</td>
                    <td className={adminStyles.tableCellBold}>PKR {Number(order.total).toLocaleString()}</td>
                    <td className={adminStyles.tableCell}>
                      <span className={`${adminStyles.statusBadge} ${(statusConfig[order.status] || statusConfig.pending).className}`}>
                        {(statusConfig[order.status] || statusConfig.pending).label}
                      </span>
                    </td>
                    <td className={adminStyles.tableCell}>
                      {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : '—'}
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={5} className={adminStyles.tableCell} style={{ textAlign: 'center', padding: '30px' }}>
                      No orders yet — they'll appear here once customers place orders
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Right Sidebar */}
        <div className={adminStyles.rightSidebar}>
          {/* Low Stock Alert */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className={adminStyles.glassCard}
          >
            <h3 className={adminStyles.sectionTitle}>
              <AlertTriangle size={16} style={{ color: '#DC2626' }} className={adminStyles.sectionTitleIcon} />
              Low Stock
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {lowStock.length > 0 ? lowStock.map(item => (
                <div key={item.id || item.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '13px', color: '#666' }}>{item.name}</span>
                  <span className={adminStyles.stockLow} style={{ fontSize: '12px' }}>{item.stock} left</span>
                </div>
              )) : (
                <span style={{ fontSize: '13px', color: '#999' }}>All products are well stocked ✓</span>
              )}
            </div>
          </motion.div>

          {/* Monthly Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className={adminStyles.glassCard}
          >
            <h3 className={adminStyles.sectionTitle}>Monthly Revenue</h3>
            <div className={adminStyles.chartContainer}>
              {[40, 65, 45, 80, 55, 95, 70, 85, 60, 90, 75, 100].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className={adminStyles.chartBar}
                />
              ))}
            </div>
            <div className={adminStyles.chartLabels}>
              <span>Jan</span>
              <span>Jun</span>
              <span>Dec</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
