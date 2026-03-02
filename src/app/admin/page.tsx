'use client';
import React from 'react';
import Link from 'next/link';
import {
    TrendingUp, ShoppingBag, DollarSign, AlertTriangle,
    ArrowUpRight, ArrowDownRight,
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, BarChart, Bar,
} from 'recharts';
import { orders, revenueData, lowStockProducts } from '@/lib/data/orders';

const kpiCards = [
    {
        label: 'Total Revenue',
        value: '₹8,95,240',
        change: '+18.4%',
        positive: true,
        icon: <DollarSign size={22} />,
        color: '#2F80ED',
        bg: 'rgba(47,128,237,0.12)',
    },
    {
        label: 'Total Orders',
        value: '2,840',
        change: '+12.1%',
        positive: true,
        icon: <ShoppingBag size={22} />,
        color: '#27AE60',
        bg: 'rgba(39,174,96,0.12)',
    },
    {
        label: 'Avg Order Value',
        value: '₹3,152',
        change: '+5.3%',
        positive: true,
        icon: <TrendingUp size={22} />,
        color: '#9B51E0',
        bg: 'rgba(155,81,224,0.12)',
    },
    {
        label: 'Low Stock Items',
        value: '3',
        change: 'Action needed',
        positive: false,
        icon: <AlertTriangle size={22} />,
        color: '#F2994A',
        bg: 'rgba(242,153,74,0.12)',
    },
];

const statusClass: Record<string, string> = {
    Delivered: 'badge-green', Shipped: 'badge-blue', Processing: 'badge-orange', Pending: 'badge-orange', Cancelled: 'badge-red',
};

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) => {
    if (active && payload && payload.length) {
        return (
            <div style={{
                background: 'var(--color-admin-card)',
                border: '1px solid var(--color-admin-border)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 16px',
                fontSize: '0.82rem',
                boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
            }}>
                <div style={{ color: 'var(--color-admin-muted)', marginBottom: '6px', fontWeight: 600 }}>{label}</div>
                {payload.map((p, i) => (
                    <div key={i} style={{ color: 'var(--color-admin-text)', fontWeight: 700 }}>
                        {p.name === 'revenue' ? `₹${p.value.toLocaleString()}` : `${p.value} orders`}
                    </div>
                ))}
            </div>
        );
    }
    return null;
};

export default function AdminDashboardPage() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {/* Page title */}
            <div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-admin-text)', letterSpacing: '-0.02em' }}>Dashboard</h1>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-admin-muted)', marginTop: '4px' }}>Welcome back, Admin. Here's what's happening today.</p>
            </div>

            {/* ── KPI Cards ── */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
            }}>
                {kpiCards.map(kpi => (
                    <div key={kpi.label} className="admin-card" style={{ padding: '22px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                            <div style={{
                                width: '44px', height: '44px', borderRadius: 'var(--radius-md)',
                                background: kpi.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: kpi.color,
                            }}>
                                {kpi.icon}
                            </div>
                            <span style={{
                                display: 'flex', alignItems: 'center', gap: '4px',
                                fontSize: '0.75rem', fontWeight: 700,
                                color: kpi.positive ? 'var(--color-success)' : 'var(--color-warning)',
                            }}>
                                {kpi.positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                                {kpi.change}
                            </span>
                        </div>
                        <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--color-admin-text)', letterSpacing: '-0.02em' }}>
                            {kpi.value}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--color-admin-muted)', marginTop: '4px' }}>
                            {kpi.label}
                        </div>
                    </div>
                ))}
            </div>

            {/* ── Charts Row ── */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }} className="charts-row">

                {/* Revenue Area Chart */}
                <div className="admin-card" style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <div>
                            <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-admin-text)' }}>Revenue Overview</h2>
                            <p style={{ fontSize: '0.78rem', color: 'var(--color-admin-muted)', marginTop: '2px' }}>Last 7 months</p>
                        </div>
                        <span className="badge badge-green" style={{ fontSize: '0.75rem' }}>↑ 18.4% this month</span>
                    </div>
                    <ResponsiveContainer width="100%" height={240}>
                        <AreaChart data={revenueData} margin={{ left: -10, right: 10, top: 10, bottom: 0 }}>
                            <defs>
                                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#2F80ED" stopOpacity={0.25} />
                                    <stop offset="95%" stopColor="#2F80ED" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                            <XAxis dataKey="month" tick={{ fill: '#6B7A99', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#6B7A99', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="revenue" name="revenue" stroke="#2F80ED" strokeWidth={2.5} fill="url(#revGrad)" dot={false} activeDot={{ r: 5, fill: '#2F80ED', strokeWidth: 2, stroke: '#fff' }} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Orders Bar Chart */}
                <div className="admin-card" style={{ padding: '24px' }}>
                    <div style={{ marginBottom: '20px' }}>
                        <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-admin-text)' }}>Orders</h2>
                        <p style={{ fontSize: '0.78rem', color: 'var(--color-admin-muted)', marginTop: '2px' }}>Monthly order volume</p>
                    </div>
                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={revenueData} margin={{ left: -20, right: 5, top: 10, bottom: 0 }} barSize={18}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                            <XAxis dataKey="month" tick={{ fill: '#6B7A99', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#6B7A99', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                            <Bar dataKey="orders" name="orders" fill="#27AE60" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* ── Bottom Row: Recent Orders + Low Stock ── */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }} className="bottom-row">

                {/* Recent Orders */}
                <div className="admin-card" style={{ overflow: 'hidden' }}>
                    <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--color-admin-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-admin-text)' }}>Recent Orders</h2>
                        <Link href="/admin/orders" style={{ fontSize: '0.78rem', color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 600 }}>View All →</Link>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                        <table className="table-base">
                            <thead>
                                <tr>
                                    <th>Order</th>
                                    <th>Customer</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.slice(0, 5).map(order => (
                                    <tr key={order.id}>
                                        <td style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '0.82rem' }}>{order.id}</td>
                                        <td>
                                            <div style={{ fontWeight: 500, fontSize: '0.85rem', color: 'var(--color-admin-text)' }}>{order.customerName}</div>
                                            <div style={{ fontSize: '0.72rem', color: 'var(--color-admin-muted)' }}>{order.customerEmail}</div>
                                        </td>
                                        <td style={{ fontWeight: 700, fontSize: '0.85rem' }}>₹{order.total.toLocaleString()}</td>
                                        <td><span className={`badge ${statusClass[order.status]}`}>{order.status}</span></td>
                                        <td style={{ fontSize: '0.78rem', color: 'var(--color-admin-muted)' }}>
                                            {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Low Stock Alert */}
                <div className="admin-card" style={{ overflow: 'hidden' }}>
                    <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--color-admin-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--color-admin-text)' }}>⚠️ Low Stock</h2>
                        <Link href="/admin/products" style={{ fontSize: '0.78rem', color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 600 }}>Manage →</Link>
                    </div>
                    <div style={{ padding: '8px 0' }}>
                        {lowStockProducts.map(item => (
                            <div key={item.id} style={{
                                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                                padding: '14px 24px',
                                borderBottom: '1px solid var(--color-admin-border)',
                            }}>
                                <div>
                                    <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--color-admin-text)', marginBottom: '2px' }}>{item.name}</div>
                                    <div style={{ fontSize: '0.72rem', color: 'var(--color-admin-muted)' }}>SKU: {item.sku}</div>
                                </div>
                                <span
                                    className={item.stock === 0 ? 'badge badge-red' : 'badge badge-orange'}
                                    style={{ fontWeight: 700, flexShrink: 0 }}
                                >
                                    {item.stock === 0 ? 'Out of Stock' : `${item.stock} left`}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 1024px) {
          .charts-row { grid-template-columns: 1fr !important; }
          .bottom-row  { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
