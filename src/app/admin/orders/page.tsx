'use client';
import React, { useState } from 'react';
import { Search, Eye } from 'lucide-react';
import { orders } from '@/lib/data/orders';

type Status = 'All' | 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

const statuses: Status[] = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

const statusClass: Record<string, string> = {
    Delivered: 'badge-green', Shipped: 'badge-blue', Processing: 'badge-orange', Pending: 'badge-orange', Cancelled: 'badge-red',
};

export default function AdminOrdersPage() {
    const [search, setSearch] = useState('');
    const [filterStatus, setFilterStatus] = useState<Status>('All');
    const [viewOrder, setViewOrder] = useState<string | null>(null);

    const filtered = orders.filter(o => {
        const matchSearch = o.id.toLowerCase().includes(search.toLowerCase()) ||
            o.customerName.toLowerCase().includes(search.toLowerCase());
        const matchStatus = filterStatus === 'All' || o.status === filterStatus;
        return matchSearch && matchStatus;
    });

    const viewedOrder = orders.find(o => o.id === viewOrder);

    return (
        <div>
            <div style={{ marginBottom: '24px' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-admin-text)', letterSpacing: '-0.02em' }}>Orders</h1>
                <p style={{ color: 'var(--color-admin-muted)', fontSize: '0.85rem', marginTop: '4px' }}>{orders.length} total orders</p>
            </div>

            {/* Filters */}
            <div className="admin-card" style={{ padding: '16px 20px', marginBottom: '20px', display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--color-admin-bg)', border: '1px solid var(--color-admin-border)', borderRadius: 'var(--radius-md)', padding: '8px 14px', flex: 1, minWidth: '200px' }}>
                    <Search size={15} color="var(--color-admin-muted)" />
                    <input
                        type="search"
                        placeholder="Search by order ID or customer…"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={{ border: 'none', background: 'transparent', fontSize: '0.85rem', outline: 'none', width: '100%', fontFamily: 'Inter, sans-serif', color: 'var(--color-admin-text)' }}
                        aria-label="Search orders"
                    />
                </div>

                {/* Status filters */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }} role="group" aria-label="Filter by status">
                    {statuses.map(s => (
                        <button
                            key={s}
                            onClick={() => setFilterStatus(s)}
                            aria-pressed={filterStatus === s}
                            style={{
                                padding: '6px 14px',
                                borderRadius: 'var(--radius-pill)',
                                border: '1.5px solid',
                                borderColor: filterStatus === s ? 'var(--color-primary)' : 'var(--color-admin-border)',
                                background: filterStatus === s ? 'rgba(47,128,237,0.15)' : 'transparent',
                                color: filterStatus === s ? 'var(--color-primary)' : 'var(--color-admin-muted)',
                                fontWeight: filterStatus === s ? 700 : 500,
                                cursor: 'pointer',
                                fontSize: '0.8rem',
                                fontFamily: 'Inter, sans-serif',
                                transition: 'all 0.2s',
                            }}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {/* Orders Table */}
            <div className="admin-card" style={{ overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table className="table-base" aria-label="Orders table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Payment</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(order => (
                                <tr key={order.id}>
                                    <td style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: '0.88rem' }}>{order.id}</td>
                                    <td>
                                        <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--color-admin-text)' }}>{order.customerName}</div>
                                        <div style={{ fontSize: '0.72rem', color: 'var(--color-admin-muted)' }}>{order.customerEmail}</div>
                                    </td>
                                    <td style={{ fontSize: '0.85rem', color: 'var(--color-admin-muted)' }}>{order.items.length} item{order.items.length > 1 ? 's' : ''}</td>
                                    <td style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--color-admin-text)' }}>₹{order.total.toLocaleString()}</td>
                                    <td><span style={{ fontSize: '0.8rem', color: 'var(--color-admin-muted)' }}>{order.paymentMethod}</span></td>
                                    <td><span className={`badge ${statusClass[order.status]}`}>{order.status}</span></td>
                                    <td style={{ fontSize: '0.78rem', color: 'var(--color-admin-muted)', whiteSpace: 'nowrap' }}>
                                        {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' })}
                                    </td>
                                    <td>
                                        <button
                                            onClick={() => setViewOrder(order.id)}
                                            aria-label={`View order ${order.id}`}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: '5px',
                                                padding: '6px 12px', borderRadius: 'var(--radius-md)',
                                                background: 'rgba(47,128,237,0.1)', border: 'none',
                                                color: 'var(--color-primary)', cursor: 'pointer',
                                                fontSize: '0.78rem', fontWeight: 600, fontFamily: 'Inter, sans-serif',
                                                transition: 'background 0.2s',
                                            }}
                                            className="view-order-btn"
                                        >
                                            <Eye size={13} /> View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={8} style={{ textAlign: 'center', padding: '40px', color: 'var(--color-admin-muted)' }}>
                                        No orders match your search.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ── Order Detail Modal ── */}
            {viewOrder && viewedOrder && (
                <div
                    role="dialog" aria-modal="true" aria-label={`Order ${viewOrder} details`}
                    style={{
                        position: 'fixed', inset: 0, zIndex: 9999,
                        background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(4px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
                    }}
                    onClick={e => { if (e.target === e.currentTarget) setViewOrder(null); }}
                >
                    <div style={{
                        background: 'var(--color-admin-card)',
                        border: '1px solid var(--color-admin-border)',
                        borderRadius: 'var(--radius-xl)',
                        maxWidth: '540px', width: '100%',
                        maxHeight: '90vh', overflowY: 'auto',
                        boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
                    }}>
                        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--color-admin-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, background: 'var(--color-admin-card)', zIndex: 5 }}>
                            <div>
                                <h2 style={{ font: '700 1.05rem/1 Inter, sans-serif', color: 'var(--color-admin-text)' }}>{viewedOrder.id}</h2>
                                <span className={`badge ${statusClass[viewedOrder.status]}`} style={{ marginTop: '6px', display: 'inline-block' }}>{viewedOrder.status}</span>
                            </div>
                            <button onClick={() => setViewOrder(null)} aria-label="Close" style={{ background: 'none', border: 'none', color: 'var(--color-admin-muted)', cursor: 'pointer', fontSize: '1.4rem', lineHeight: 1, padding: '4px' }}>×</button>
                        </div>
                        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-admin-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Customer</div>
                                <div style={{ fontWeight: 600, color: 'var(--color-admin-text)' }}>{viewedOrder.customerName}</div>
                                <div style={{ fontSize: '0.82rem', color: 'var(--color-admin-muted)' }}>{viewedOrder.customerEmail}</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-admin-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Items</div>
                                {viewedOrder.items.map(item => (
                                    <div key={item.productId} style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--color-admin-border)' }}>
                                        <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', objectFit: 'contain', background: 'var(--color-admin-bg)' }} />
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--color-admin-text)' }}>{item.name}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--color-admin-muted)' }}>Qty: {item.quantity}</div>
                                        </div>
                                        <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--color-admin-text)' }}>₹{(item.price * item.quantity).toLocaleString()}</div>
                                    </div>
                                ))}
                                <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '12px', fontWeight: 800, fontSize: '1rem', color: 'var(--color-primary)' }}>
                                    Total: ₹{viewedOrder.total.toLocaleString()}
                                </div>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-admin-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Delivery Address</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--color-admin-text)', lineHeight: 1.6 }}>{viewedOrder.address}</div>
                            </div>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <select
                                    style={{
                                        flex: 1, background: 'var(--color-admin-bg)', border: '1px solid var(--color-admin-border)',
                                        borderRadius: 'var(--radius-md)', padding: '8px 12px', color: 'var(--color-admin-text)',
                                        fontSize: '0.85rem', fontFamily: 'Inter, sans-serif', outline: 'none', cursor: 'pointer',
                                    }}
                                    defaultValue={viewedOrder.status}
                                    aria-label="Update order status"
                                >
                                    {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                                <button className="btn btn-primary btn-sm" style={{ flexShrink: 0 }}>Update Status</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
        .view-order-btn:hover { background: rgba(47,128,237,0.2) !important; }
      `}</style>
        </div>
    );
}
