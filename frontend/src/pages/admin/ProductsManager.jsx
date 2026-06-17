import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Search, X, Save } from 'lucide-react';
import axios from 'axios';
import adminStyles from './Admin.module.css';

const emptyProduct = {
  name: '',
  slug: '',
  price: '',
  discountPrice: '',
  currency: 'PKR',
  category: '',
  collection: '',
  images: [],
  sizes: [],
  colors: [],
  description: '',
  features: [],
  stock: '',
  tags: [],
  badge: '',
};

export default function ProductsManager() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [editForm, setEditForm] = useState({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState({ ...emptyProduct });
  const [addErrors, setAddErrors] = useState({});
  const [saving, setSaving] = useState(false);

  // Fetch products from API
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/products?limit=100');
      setProducts(data.products || []);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  // Generate slug from name
  const generateSlug = (name) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  };

  // --- ADD PRODUCT ---
  const validateAddForm = () => {
    const errs = {};
    if (!addForm.name.trim()) errs.name = 'Product name is required';
    if (!addForm.price || Number(addForm.price) <= 0) errs.price = 'Valid price is required';
    if (!addForm.category.trim()) errs.category = 'Category is required';
    if (!addForm.collection.trim()) errs.collection = 'Collection is required';
    if (!addForm.stock || Number(addForm.stock) < 0) errs.stock = 'Valid stock is required';
    return errs;
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const errs = validateAddForm();
    if (Object.keys(errs).length > 0) {
      setAddErrors(errs);
      return;
    }
    setAddErrors({});
    setSaving(true);
    try {
      const payload = {
        ...addForm,
        slug: addForm.slug || generateSlug(addForm.name),
        price: Number(addForm.price),
        discountPrice: addForm.discountPrice ? Number(addForm.discountPrice) : null,
        stock: Number(addForm.stock),
        images: typeof addForm.images === 'string'
          ? addForm.images.split(',').map(s => s.trim()).filter(Boolean)
          : addForm.images,
        sizes: typeof addForm.sizes === 'string'
          ? addForm.sizes.split(',').map(s => s.trim()).filter(Boolean)
          : addForm.sizes,
        features: typeof addForm.features === 'string'
          ? addForm.features.split(',').map(s => s.trim()).filter(Boolean)
          : addForm.features,
        tags: typeof addForm.tags === 'string'
          ? addForm.tags.split(',').map(s => s.trim()).filter(Boolean)
          : addForm.tags,
        colors: typeof addForm.colors === 'string'
          ? addForm.colors.split(',').map(s => {
              const trimmed = s.trim();
              return { name: trimmed, hex: '#000000' };
            }).filter(c => c.name)
          : addForm.colors,
      };
      await axios.post('/api/products', payload);
      setAddForm({ ...emptyProduct });
      setShowAddForm(false);
      fetchProducts();
    } catch (err) {
      console.error('Failed to add product:', err);
      setAddErrors({ general: err.response?.data?.error || 'Failed to add product' });
    } finally {
      setSaving(false);
    }
  };

  // --- EDIT PRODUCT ---
  const handleEdit = (product) => {
    setEditingId(product.id);
    setEditForm({ ...product });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put(`/api/products/${editingId}`, editForm);
      setEditingId(null);
      fetchProducts();
    } catch (err) {
      console.error('Failed to update product:', err);
    } finally {
      setSaving(false);
    }
  };

  // --- DELETE PRODUCT ---
  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`/api/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error('Failed to delete product:', err);
    }
  };

  return (
    <div className={adminStyles.page}>
      {/* Top Bar */}
      <div className={adminStyles.topBar}>
        <div>
          <h1 className={adminStyles.heading}>Products</h1>
          <p className={adminStyles.subtext}>{products.length} products total</p>
        </div>
        <button
          className={showAddForm ? adminStyles.buttonSecondary : adminStyles.buttonPrimary}
          onClick={() => { setShowAddForm(!showAddForm); setAddErrors({}); }}
        >
          {showAddForm ? <><X size={16} /> Cancel</> : <><Plus size={16} /> Add Product</>}
        </button>
      </div>

      {/* Add Product Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleAddProduct}
            className={adminStyles.addFormCard}
            style={{ overflow: 'hidden' }}
          >
            <h3 className={adminStyles.addFormTitle}>New Product</h3>
            {addErrors.general && (
              <p style={{ color: '#DC2626', fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>
                {addErrors.general}
              </p>
            )}
            <div className={adminStyles.formGrid}>
              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Product Name *</label>
                <input
                  value={addForm.name}
                  onChange={e => { setAddForm({ ...addForm, name: e.target.value }); setAddErrors({ ...addErrors, name: '' }); }}
                  placeholder="e.g. Shadow Noir Oversized Tee"
                  className={adminStyles.formInput}
                />
                {addErrors.name && <span style={{ color: '#DC2626', fontSize: '11px', fontWeight: 600 }}>{addErrors.name}</span>}
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Slug (auto-generated if empty)</label>
                <input
                  value={addForm.slug}
                  onChange={e => setAddForm({ ...addForm, slug: e.target.value })}
                  placeholder="e.g. shadow-noir-oversized-tee"
                  className={adminStyles.formInput}
                />
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Price (PKR) *</label>
                <input
                  type="number"
                  value={addForm.price}
                  onChange={e => { setAddForm({ ...addForm, price: e.target.value }); setAddErrors({ ...addErrors, price: '' }); }}
                  placeholder="4500"
                  className={adminStyles.formInput}
                />
                {addErrors.price && <span style={{ color: '#DC2626', fontSize: '11px', fontWeight: 600 }}>{addErrors.price}</span>}
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Discount Price (PKR)</label>
                <input
                  type="number"
                  value={addForm.discountPrice}
                  onChange={e => setAddForm({ ...addForm, discountPrice: e.target.value })}
                  placeholder="3800"
                  className={adminStyles.formInput}
                />
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Category *</label>
                <select
                  value={addForm.category}
                  onChange={e => { setAddForm({ ...addForm, category: e.target.value }); setAddErrors({ ...addErrors, category: '' }); }}
                  className={adminStyles.formSelect}
                >
                  <option value="">Select category</option>
                  <option value="oversized">Oversized</option>
                  <option value="polos">Polos</option>
                  <option value="gym">Gym</option>
                  <option value="tracksuits">Tracksuits</option>
                  <option value="streetwear">Streetwear</option>
                </select>
                {addErrors.category && <span style={{ color: '#DC2626', fontSize: '11px', fontWeight: 600 }}>{addErrors.category}</span>}
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Collection *</label>
                <select
                  value={addForm.collection}
                  onChange={e => { setAddForm({ ...addForm, collection: e.target.value }); setAddErrors({ ...addErrors, collection: '' }); }}
                  className={adminStyles.formSelect}
                >
                  <option value="">Select collection</option>
                  <option value="streetwear">Streetwear</option>
                  <option value="gym">Gym & Performance</option>
                  <option value="eid">Eid Collection</option>
                  <option value="oversized">Oversized</option>
                  <option value="tracksuits">Tracksuits</option>
                </select>
                {addErrors.collection && <span style={{ color: '#DC2626', fontSize: '11px', fontWeight: 600 }}>{addErrors.collection}</span>}
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Stock *</label>
                <input
                  type="number"
                  value={addForm.stock}
                  onChange={e => { setAddForm({ ...addForm, stock: e.target.value }); setAddErrors({ ...addErrors, stock: '' }); }}
                  placeholder="45"
                  className={adminStyles.formInput}
                />
                {addErrors.stock && <span style={{ color: '#DC2626', fontSize: '11px', fontWeight: 600 }}>{addErrors.stock}</span>}
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Badge</label>
                <input
                  value={addForm.badge}
                  onChange={e => setAddForm({ ...addForm, badge: e.target.value })}
                  placeholder="e.g. New Arrival, Best Seller"
                  className={adminStyles.formInput}
                />
              </div>

              <div className={adminStyles.formGroup} style={{ gridColumn: '1 / -1' }}>
                <label className={adminStyles.formLabel}>Description</label>
                <textarea
                  value={addForm.description}
                  onChange={e => setAddForm({ ...addForm, description: e.target.value })}
                  placeholder="Product description..."
                  className={adminStyles.formInput}
                  rows={3}
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Sizes (comma-separated)</label>
                <input
                  value={typeof addForm.sizes === 'string' ? addForm.sizes : addForm.sizes.join(', ')}
                  onChange={e => setAddForm({ ...addForm, sizes: e.target.value })}
                  placeholder="S, M, L, XL, XXL"
                  className={adminStyles.formInput}
                />
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Image URLs (comma-separated)</label>
                <input
                  value={typeof addForm.images === 'string' ? addForm.images : addForm.images.join(', ')}
                  onChange={e => setAddForm({ ...addForm, images: e.target.value })}
                  placeholder="https://example.com/image1.jpg, ..."
                  className={adminStyles.formInput}
                />
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Features (comma-separated)</label>
                <input
                  value={typeof addForm.features === 'string' ? addForm.features : addForm.features.join(', ')}
                  onChange={e => setAddForm({ ...addForm, features: e.target.value })}
                  placeholder="300 GSM cotton, Dropped shoulders"
                  className={adminStyles.formInput}
                />
              </div>

              <div className={adminStyles.formGroup}>
                <label className={adminStyles.formLabel}>Tags (comma-separated)</label>
                <input
                  value={typeof addForm.tags === 'string' ? addForm.tags : addForm.tags.join(', ')}
                  onChange={e => setAddForm({ ...addForm, tags: e.target.value })}
                  placeholder="new, featured, bestseller"
                  className={adminStyles.formInput}
                />
              </div>

              <div className={adminStyles.addFormActions}>
                <button
                  type="submit"
                  className={adminStyles.buttonPrimary}
                  style={{ flex: 1 }}
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Create Product'}
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Search */}
      <div className={adminStyles.searchWrapper}>
        <Search size={16} className={adminStyles.searchIcon} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search products by name or category..."
          className={adminStyles.searchInput}
        />
      </div>

      {/* Loading */}
      {loading ? (
        <div className={adminStyles.emptyState} style={{ padding: '60px 0' }}>
          <div className={adminStyles.emptyStateTitle}>Loading products...</div>
        </div>
      ) : (
        /* Table */
        <div className={adminStyles.tableContainer}>
          <div className={adminStyles.tableScroll}>
            <table className={adminStyles.table}>
              <thead>
                <tr>
                  <th className={adminStyles.tableCellHeader}>Product</th>
                  <th className={adminStyles.tableCellHeader}>Category</th>
                  <th className={adminStyles.tableCellHeader}>Price</th>
                  <th className={adminStyles.tableCellHeader}>Stock</th>
                  <th className={adminStyles.tableCellHeader}>Badge</th>
                  <th className={adminStyles.tableCellHeader}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(product => (
                  <tr key={product.id} className={adminStyles.tableRow}>
                    {/* Product Name + Image */}
                    <td className={adminStyles.tableCell}>
                      <div className={adminStyles.productNameCell}>
                        {product.images && product.images.length > 0 && (
                          <div className={adminStyles.productThumb}>
                            <img src={product.images[0]} alt={product.name} />
                          </div>
                        )}
                        {editingId === product.id ? (
                          <input
                            value={editForm.name}
                            onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                            className={adminStyles.inlineInput}
                          />
                        ) : (
                          <span style={{ fontWeight: 600, color: '#0A0A0A' }}>{product.name}</span>
                        )}
                      </div>
                    </td>
                    {/* Category */}
                    <td className={adminStyles.tableCell} style={{ textTransform: 'capitalize' }}>
                      {product.category}
                    </td>
                    {/* Price */}
                    <td className={adminStyles.tableCell}>
                      {editingId === product.id ? (
                        <input
                          type="number"
                          value={editForm.price}
                          onChange={e => setEditForm({ ...editForm, price: parseInt(e.target.value) })}
                          className={adminStyles.inlineInput}
                          style={{ width: '100px' }}
                        />
                      ) : (
                        <span className={adminStyles.tableCellGold} style={{ padding: 0 }}>
                          PKR {Number(product.price).toLocaleString()}
                        </span>
                      )}
                    </td>
                    {/* Stock */}
                    <td className={adminStyles.tableCell}>
                      {editingId === product.id ? (
                        <input
                          type="number"
                          value={editForm.stock}
                          onChange={e => setEditForm({ ...editForm, stock: parseInt(e.target.value) })}
                          className={adminStyles.inlineInput}
                          style={{ width: '80px' }}
                        />
                      ) : (
                        <span className={product.stock < 10 ? adminStyles.stockLow : adminStyles.stockNormal}>
                          {product.stock}
                        </span>
                      )}
                    </td>
                    {/* Badge */}
                    <td className={adminStyles.tableCell}>
                      {product.badge ? (
                        <span className={adminStyles.productBadge}>{product.badge}</span>
                      ) : (
                        <span className={adminStyles.noBadge}>—</span>
                      )}
                    </td>
                    {/* Actions */}
                    <td className={adminStyles.tableCell}>
                      {editingId === product.id ? (
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button
                            onClick={handleSave}
                            className={`${adminStyles.buttonIcon} ${adminStyles.buttonIconSuccess}`}
                            title="Save"
                            disabled={saving}
                          >
                            <Save size={16} />
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className={adminStyles.buttonIcon}
                            title="Cancel"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button
                            onClick={() => handleEdit(product)}
                            className={`${adminStyles.buttonIcon} ${adminStyles.buttonIconGold}`}
                            title="Edit"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(product.id)}
                            className={`${adminStyles.buttonIcon} ${adminStyles.buttonIconDanger}`}
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && !loading && (
                  <tr>
                    <td colSpan={6} className={adminStyles.tableCell} style={{ textAlign: 'center', padding: '40px' }}>
                      <div className={adminStyles.emptyState}>
                        <div className={adminStyles.emptyStateIcon}>📦</div>
                        <div className={adminStyles.emptyStateTitle}>No products found</div>
                        <div className={adminStyles.emptyStateDescription}>
                          {search ? 'Try adjusting your search' : 'Add your first product to get started'}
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
