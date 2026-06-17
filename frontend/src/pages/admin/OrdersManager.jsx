import { useState, useEffect, useCallback } from 'react';
import { Search } from 'lucide-react';
import axios from 'axios';
import adminStyles from './Admin.module.css';

const statuses = ['pending', 'confirmed', 'shipped', 'delivered'];

const statusStyleMap = {
  pending: adminStyles.statusSelectPending,
  confirmed: adminStyles.statusSelectConfirmed,
  shipped: adminStyles.statusSelectShipped,
  delivered: adminStyles.statusSelectDelivered,
};

export default function OrdersManager() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (filterStatus !== 'all') params.status = filterStatus;
      const { data } = await axios.get('/api/orders', { params: { ...params, limit: 100 } });
      setOrders(data.orders || []);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    } finally {
      setLoading(false);
    }
  }, [filterStatus]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const filtered = orders.filter(o => {
    const customerName = o.customer?.name || '';
    const orderId = o.orderId || '';
    return customerName.toLowerCase().includes(search.toLowerCase()) ||
           orderId.toLowerCase().includes(search.toLowerCase());
  });

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`/api/orders/${id}/status`, { status: newStatus });
      fetchOrders();
    } catch (err) {
      console.error('Failed to update order status:', err);
    }
  };

  const getOrderCount = (status) => {
    if (status === 'all') return orders.length;
    return orders.filter(o => o.status === status).length;
  };

  return (
    <div className={adminStyles.page}>
      {/* Header */}
      <div>
        <h1 className={adminStyles.heading}>Orders</h1>
        <p className={adminStyles.subtext}>{orders.length} total orders</p>
      </div>

      {/* Search + Filters */}
      <div className={adminStyles.topBar}>
        <div className={adminStyles.searchWrapper}>
          <Search size={16} className={adminStyles.searchIcon} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by customer or order ID..."
            className={adminStyles.searchInput}
          />
        </div>
        <div className={adminStyles.filterBar}>
          <button
            onClick={() => setFilterStatus('all')}
            className={filterStatus === 'all' ? adminStyles.filterButtonActive : adminStyles.filterButton}
          >
            All ({getOrderCount('all')})
          </button>
          {statuses.map(s => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={filterStatus === s ? adminStyles.filterButtonActive : adminStyles.filterButton}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)} ({getOrderCount(s)})
            </button>
          ))}
        </div>
      </div>

      {/* Loading */}
      {loading ? (
        <div className={adminStyles.emptyState} style={{ padding: '60px 0' }}>
          <div className={adminStyles.emptyStateTitle}>Loading orders...</div>
        </div>
      ) : (
        /* Orders Table */
        <div className={adminStyles.tableContainer}>
          <div className={adminStyles.tableScroll}>
            <table className={adminStyles.table}>
              <thead>
                <tr>
                  <th className={adminStyles.tableCellHeader}>Order ID</th>
                  <th className={adminStyles.tableCellHeader}>Customer</th>
                  <th className={adminStyles.tableCellHeader}>Phone</th>
                  <th className={adminStyles.tableCellHeader}>Items</th>
                  <th className={adminStyles.tableCellHeader}>Total</th>
                  <th className={adminStyles.tableCellHeader}>Status</th>
                  <th className={adminStyles.tableCellHeader}>Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(order => (
                  <tr key={order.id} className={adminStyles.tableRow}>
                    <td className={adminStyles.tableCellGold}>{order.orderId}</td>
                    <td className={adminStyles.tableCellBold}>{order.customer?.name || '—'}</td>
                    <td className={adminStyles.tableCell} style={{ fontSize: '12px' }}>{order.customer?.phone || '—'}</td>
                    <td className={adminStyles.tableCell}>{Array.isArray(order.items) ? order.items.length : 0}</td>
                    <td className={adminStyles.tableCellBold}>PKR {Number(order.total).toLocaleString()}</td>
                    <td className={adminStyles.tableCell}>
                      <select
                        value={order.status}
                        onChange={e => updateStatus(order.id, e.target.value)}
                        className={`${adminStyles.statusSelect} ${statusStyleMap[order.status] || ''}`}
                      >
                        {statuses.map(s => (
                          <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                        ))}
                      </select>
                    </td>
                    <td className={adminStyles.tableCell}>
                      {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : '—'}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && !loading && (
                  <tr>
                    <td colSpan={7} className={adminStyles.tableCell}>
                      <div className={adminStyles.emptyState}>
                        <div className={adminStyles.emptyStateIcon}>🛒</div>
                        <div className={adminStyles.emptyStateTitle}>No orders found</div>
                        <div className={adminStyles.emptyStateDescription}>
                          {search || filterStatus !== 'all' ? 'Try adjusting your filters' : 'Orders will appear here when customers place them'}
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
