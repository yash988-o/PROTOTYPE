'use client';
import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X } from 'lucide-react';
import { products } from '@/lib/data/products';

export default function AdminProductsPage() {
    const [search, setSearch] = useState('');
    const [addModal, setAddModal] = useState(false);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase())
    );

    const statusStyle = (s: string) => {
        if (s === 'active') return 'badge-green';
        if (s === 'inactive') return 'badge-red';
        return 'badge-orange';
    };

    return (
        <div>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', gap: '16px', flexWrap: 'wrap' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-admin-text)', letterSpacing: '-0.02em' }}>Products</h1>
                    <p style={{ color: 'var(--color-admin-muted)', fontSize: '0.85rem', marginTop: '4px' }}>Manage your inventory — {products.length} total products</p>
                </div>
                <button
                    onClick={() => setAddModal(true)}
                    className="btn btn-primary"
                    id="add-product-btn"
                    aria-label="Add new product"
                >
                    <Plus size={16} /> Add Product
                </button>
            </div>

            {/* Filters bar */}
            <div className="admin-card" style={{ padding: '16px 20px', marginBottom: '20px', display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--color-admin-bg)', border: '1px solid var(--color-admin-border)', borderRadius: 'var(--radius-md)', padding: '8px 14px', flex: 1, minWidth: '200px' }}>
                    <Search size={15} color="var(--color-admin-muted)" />
                    <input
                        type="search"
                        id="product-search"
                        placeholder="Search by name or SKU…"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="input-admin"
                        style={{ border: 'none', background: 'transparent', fontSize: '0.85rem', outline: 'none', width: '100%', fontFamily: 'Inter, sans-serif' }}
                        aria-label="Search products"
                    />
                </div>
                <select
                    style={{
                        background: 'var(--color-admin-bg)',
                        border: '1px solid var(--color-admin-border)',
                        borderRadius: 'var(--radius-md)',
                        padding: '8px 12px',
                        color: 'var(--color-admin-text)',
                        fontSize: '0.85rem',
                        fontFamily: 'Inter, sans-serif',
                        cursor: 'pointer',
                        outline: 'none',
                    }}
                    aria-label="Filter by category"
                >
                    <option value="">All Categories</option>
                    <option value="health-devices">Health Devices</option>
                    <option value="supplements">Supplements</option>
                    <option value="skin-care">Skin Care</option>
                    <option value="kids-care">Kids Care</option>
                </select>
                <select
                    style={{
                        background: 'var(--color-admin-bg)',
                        border: '1px solid var(--color-admin-border)',
                        borderRadius: 'var(--radius-md)',
                        padding: '8px 12px',
                        color: 'var(--color-admin-text)',
                        fontSize: '0.85rem',
                        fontFamily: 'Inter, sans-serif',
                        cursor: 'pointer',
                        outline: 'none',
                    }}
                    aria-label="Filter by status"
                >
                    <option value="">All Status</option>
                    <option value="active">Active</option>
                    <option value="low_stock">Low Stock</option>
                    <option value="inactive">Inactive</option>
                </select>
            </div>

            {/* Products Table */}
            <div className="admin-card" style={{ overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table className="table-base" aria-label="Products table">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>SKU</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Stock</th>
                                <th>Batches</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(product => (
                                <tr key={product.id}>
                                    {/* Product */}
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                style={{
                                                    width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
                                                    objectFit: 'contain', background: 'rgba(47,128,237,0.06)',
                                                    border: '1px solid var(--color-admin-border)',
                                                    flexShrink: 0,
                                                }}
                                            />
                                            <div>
                                                <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--color-admin-text)', whiteSpace: 'nowrap' }}>{product.name}</div>
                                                <div style={{ fontSize: '0.72rem', color: 'var(--color-admin-muted)', marginTop: '2px' }}>{product.reviewCount.toLocaleString()} reviews · ★ {product.rating}</div>
                                            </div>
                                        </div>
                                    </td>
                                    {/* SKU */}
                                    <td><span style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: 'var(--color-admin-muted)' }}>{product.sku}</span></td>
                                    {/* Category */}
                                    <td><span className="badge badge-blue">{product.category}</span></td>
                                    {/* Price */}
                                    <td>
                                        <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--color-admin-text)' }}>₹{product.price.toLocaleString()}</div>
                                        {product.originalPrice && (
                                            <div style={{ fontSize: '0.72rem', color: 'var(--color-admin-muted)', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString()}</div>
                                        )}
                                    </td>
                                    {/* Stock */}
                                    <td>
                                        <div style={{
                                            fontWeight: 700,
                                            fontSize: '0.88rem',
                                            color: product.stockCount === 0 ? 'var(--color-error)' : product.stockCount < 10 ? 'var(--color-warning)' : 'var(--color-admin-text)',
                                        }}>
                                            {product.stockCount}
                                        </div>
                                    </td>
                                    {/* Batch Count */}
                                    <td style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-admin-text)' }}>{product.batchCount}</td>
                                    {/* Status */}
                                    <td>
                                        <span className={`badge ${statusStyle(product.status)}`} style={{ textTransform: 'capitalize' }}>
                                            {product.status === 'low_stock' ? 'Low Stock' : product.status}
                                        </span>
                                    </td>
                                    {/* Actions */}
                                    <td>
                                        <div style={{ display: 'flex', gap: '6px' }}>
                                            <button
                                                aria-label={`Edit ${product.name}`}
                                                style={{
                                                    width: '32px', height: '32px', borderRadius: 'var(--radius-sm)',
                                                    background: 'rgba(47,128,237,0.1)', border: 'none', cursor: 'pointer',
                                                    color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    transition: 'background 0.2s',
                                                }}
                                                className="action-edit-btn"
                                            >
                                                <Edit2 size={13} />
                                            </button>
                                            <button
                                                aria-label={`Delete ${product.name}`}
                                                onClick={() => setDeleteId(product.id)}
                                                style={{
                                                    width: '32px', height: '32px', borderRadius: 'var(--radius-sm)',
                                                    background: 'rgba(235,87,87,0.1)', border: 'none', cursor: 'pointer',
                                                    color: 'var(--color-error)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    transition: 'background 0.2s',
                                                }}
                                                className="action-delete-btn"
                                            >
                                                <Trash2 size={13} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div style={{ padding: '14px 24px', borderTop: '1px solid var(--color-admin-border)', fontSize: '0.8rem', color: 'var(--color-admin-muted)', display: 'flex', justifyContent: 'space-between' }}>
                    <span>Showing {filtered.length} of {products.length} products</span>
                </div>
            </div>

            {/* ── Add Product Modal ── */}
            {addModal && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Add new product"
                    style={{
                        position: 'fixed', inset: 0, zIndex: 9999,
                        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        padding: '20px',
                    }}
                >
                    <div style={{
                        background: 'var(--color-admin-card)',
                        border: '1px solid var(--color-admin-border)',
                        borderRadius: 'var(--radius-xl)',
                        boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
                        width: '100%',
                        maxWidth: '560px',
                        maxHeight: '90vh',
                        overflowY: 'auto',
                    }}>
                        {/* Modal header */}
                        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--color-admin-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, background: 'var(--color-admin-card)', zIndex: 10 }}>
                            <h2 style={{ font: '700 1.05rem/1 Inter, sans-serif', color: 'var(--color-admin-text)' }}>Add New Product</h2>
                            <button
                                onClick={() => setAddModal(false)}
                                aria-label="Close modal"
                                style={{ background: 'none', border: 'none', color: 'var(--color-admin-muted)', cursor: 'pointer', padding: '4px' }}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Form */}
                        <form style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }} onSubmit={e => { e.preventDefault(); setAddModal(false); }}>
                            {[
                                { label: 'Product Name', placeholder: 'e.g. Omron BP Monitor HEM-7120', type: 'text', id: 'pname' },
                                { label: 'SKU', placeholder: 'e.g. OMR-HEM-7120', type: 'text', id: 'psku' },
                                { label: 'Price (₹)', placeholder: '0.00', type: 'number', id: 'pprice' },
                                { label: 'MRP (₹)', placeholder: '0.00', type: 'number', id: 'pmrp' },
                                { label: 'Stock Count', placeholder: '0', type: 'number', id: 'pstock' },
                            ].map(f => (
                                <div key={f.id}>
                                    <label htmlFor={f.id} style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-admin-muted)', display: 'block', marginBottom: '6px' }}>{f.label}</label>
                                    <input id={f.id} type={f.type} placeholder={f.placeholder} className="input-base input-admin" />
                                </div>
                            ))}

                            {/* Category */}
                            <div>
                                <label htmlFor="pcategory" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-admin-muted)', display: 'block', marginBottom: '6px' }}>Category</label>
                                <select id="pcategory" className="input-base input-admin" style={{ cursor: 'pointer' }}>
                                    <option value="">Select category</option>
                                    <option>Health Devices</option>
                                    <option>Supplements</option>
                                    <option>Skin Care</option>
                                    <option>Kids Care</option>
                                </select>
                            </div>

                            {/* Description */}
                            <div>
                                <label htmlFor="pdesc" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-admin-muted)', display: 'block', marginBottom: '6px' }}>Short Description</label>
                                <textarea id="pdesc" rows={3} placeholder="Brief product description…" className="input-base input-admin" style={{ resize: 'vertical' }} />
                            </div>

                            <div style={{ display: 'flex', gap: '12px', marginTop: '4px' }}>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Product</button>
                                <button type="button" onClick={() => setAddModal(false)} className="btn btn-outline" style={{ flex: 1 }}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* ── Delete Confirm Modal ── */}
            {deleteId && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Confirm deletion"
                    style={{
                        position: 'fixed', inset: 0, zIndex: 9999,
                        background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        padding: '20px',
                    }}
                >
                    <div style={{
                        background: 'var(--color-admin-card)',
                        border: '1px solid var(--color-admin-border)',
                        borderRadius: 'var(--radius-xl)',
                        padding: '32px',
                        maxWidth: '380px',
                        width: '100%',
                        textAlign: 'center',
                    }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🗑️</div>
                        <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-admin-text)', marginBottom: '8px' }}>Delete Product?</h2>
                        <p style={{ fontSize: '0.85rem', color: 'var(--color-admin-muted)', lineHeight: 1.65, marginBottom: '24px' }}>
                            This action cannot be undone. The product will be permanently removed from your inventory.
                        </p>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button
                                onClick={() => setDeleteId(null)}
                                className="btn btn-outline"
                                style={{ flex: 1 }}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => setDeleteId(null)}
                                style={{ flex: 1, padding: '10px 20px', borderRadius: 'var(--radius-pill)', background: 'var(--color-error)', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' }}
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
        .action-edit-btn:hover   { background: rgba(47,128,237,0.2) !important; }
        .action-delete-btn:hover { background: rgba(235,87,87,0.2) !important; }
      `}</style>
        </div>
    );
}
