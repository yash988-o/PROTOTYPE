'use client';
import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, Eye } from 'lucide-react';

type RefundStatus = 'Pending' | 'Approved' | 'Rejected';

interface Refund {
    id: string;
    orderId: string;
    customer: string;
    amount: number;
    reason: string;
    date: string;
    status: RefundStatus;
}

const mockRefunds: Refund[] = [
    { id: 'REF-001', orderId: 'ORD-2402', customer: 'Rajesh Kumar', amount: 515, reason: 'Product damaged on delivery', date: '2026-02-27', status: 'Pending' },
    { id: 'REF-002', orderId: 'ORD-2405', customer: 'Meena Rajan', amount: 699, reason: 'Order cancelled before dispatch', date: '2026-02-19', status: 'Approved' },
    { id: 'REF-003', orderId: 'ORD-2401', customer: 'Priya Sharma', amount: 2499, reason: 'Wrong product delivered', date: '2026-02-24', status: 'Rejected' },
    { id: 'REF-004', orderId: 'ORD-2403', customer: 'Anjali Mehta', amount: 499, reason: 'Product not as described', date: '2026-03-01', status: 'Pending' },
];

const statusConfig: Record<RefundStatus, { cls: string; icon: React.ReactNode; label: string }> = {
    Pending: { cls: 'badge-orange', icon: <Clock size={13} />, label: 'Pending' },
    Approved: { cls: 'badge-green', icon: <CheckCircle size={13} />, label: 'Approved' },
    Rejected: { cls: 'badge-red', icon: <XCircle size={13} />, label: 'Rejected' },
};

export default function AdminRefundsPage() {
    const [refunds, setRefunds] = useState<Refund[]>(mockRefunds);
    const [filter, setFilter] = useState<'All' | RefundStatus>('All');
    const [detail, setDetail] = useState<Refund | null>(null);

    const handleAction = (id: string, action: RefundStatus) => {
        setRefunds(prev => prev.map(r => r.id === id ? { ...r, status: action } : r));
        setDetail(null);
    };

    const filtered = refunds.filter(r => filter === 'All' || r.status === filter);
    const pending = refunds.filter(r => r.status === 'Pending').length;

    return (
        <div>
            <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-admin-text)', letterSpacing: '-0.02em' }}>Refund Requests</h1>
                    <p style={{ color: 'var(--color-admin-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
                        {refunds.length} total requests · <span style={{ color: 'var(--color-warning)', fontWeight: 600 }}>{pending} pending</span>
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '8px', background: 'var(--color-admin-surface)', border: '1px solid var(--color-admin-border)', borderRadius: 'var(--radius-md)', padding: '4px' }}>
                    {(['All', 'Pending', 'Approved', 'Rejected'] as const).map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            style={{
                                padding: '7px 14px',
                                borderRadius: 'calc(var(--radius-md) - 2px)',
                                border: 'none',
                                background: filter === f ? 'var(--color-admin-card)' : 'transparent',
                                color: filter === f ? 'var(--color-admin-text)' : 'var(--color-admin-muted)',
                                fontWeight: filter === f ? 700 : 500,
                                fontSize: '0.82rem',
                                cursor: 'pointer',
                                fontFamily: 'Inter, sans-serif',
                                transition: 'all 0.2s',
                                boxShadow: filter === f ? '0 1px 4px rgba(0,0,0,0.2)' : 'none',
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                {[
                    { label: 'Total Refunds', value: refunds.length.toString(), color: 'var(--color-admin-text)' },
                    { label: 'Pending', value: refunds.filter(r => r.status === 'Pending').length.toString(), color: 'var(--color-warning)' },
                    { label: 'Approved', value: refunds.filter(r => r.status === 'Approved').length.toString(), color: 'var(--color-success)' },
                    { label: 'Total Amount', value: `₹${refunds.filter(r => r.status !== 'Rejected').reduce((s, r) => s + r.amount, 0).toLocaleString()}`, color: 'var(--color-primary)' },
                ].map(s => (
                    <div key={s.label} className="admin-card" style={{ padding: '18px 20px' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: s.color, letterSpacing: '-0.02em' }}>{s.value}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--color-admin-muted)', marginTop: '4px' }}>{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Refunds table */}
            <div className="admin-card" style={{ overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table className="table-base" aria-label="Refund requests table">
                        <thead>
                            <tr>
                                <th>Refund ID</th>
                                <th>Order</th>
                                <th>Customer</th>
                                <th>Amount</th>
                                <th>Reason</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(r => {
                                const sc = statusConfig[r.status];
                                return (
                                    <tr key={r.id}>
                                        <td style={{ fontWeight: 700, color: 'var(--color-primary)', fontSize: '0.85rem' }}>{r.id}</td>
                                        <td style={{ fontSize: '0.82rem', color: 'var(--color-admin-muted)', fontWeight: 600 }}>{r.orderId}</td>
                                        <td style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--color-admin-text)' }}>{r.customer}</td>
                                        <td style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--color-admin-text)' }}>₹{r.amount.toLocaleString()}</td>
                                        <td>
                                            <div style={{
                                                fontSize: '0.8rem', color: 'var(--color-admin-muted)',
                                                maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                                            }} title={r.reason}>
                                                {r.reason}
                                            </div>
                                        </td>
                                        <td style={{ fontSize: '0.78rem', color: 'var(--color-admin-muted)', whiteSpace: 'nowrap' }}>
                                            {new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: '2-digit' })}
                                        </td>
                                        <td>
                                            <span className={`badge ${sc.cls}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                                {sc.icon} {sc.label}
                                            </span>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '6px' }}>
                                                <button
                                                    onClick={() => setDetail(r)}
                                                    aria-label={`View refund ${r.id}`}
                                                    style={{
                                                        padding: '5px 10px', borderRadius: 'var(--radius-sm)',
                                                        background: 'rgba(107,122,153,0.12)', border: 'none',
                                                        color: 'var(--color-admin-muted)', cursor: 'pointer',
                                                        fontSize: '0.75rem', fontWeight: 600, fontFamily: 'Inter, sans-serif',
                                                        display: 'flex', alignItems: 'center', gap: '4px',
                                                        transition: 'background 0.2s',
                                                    }}
                                                    className="ref-view-btn"
                                                >
                                                    <Eye size={12} /> View
                                                </button>
                                                {r.status === 'Pending' && (
                                                    <>
                                                        <button
                                                            onClick={() => handleAction(r.id, 'Approved')}
                                                            aria-label={`Approve refund ${r.id}`}
                                                            style={{
                                                                padding: '5px 10px', borderRadius: 'var(--radius-sm)',
                                                                background: 'rgba(39,174,96,0.15)', border: 'none',
                                                                color: 'var(--color-success)', cursor: 'pointer',
                                                                fontSize: '0.75rem', fontWeight: 700, fontFamily: 'Inter, sans-serif',
                                                                display: 'flex', alignItems: 'center', gap: '3px',
                                                                transition: 'background 0.2s',
                                                            }}
                                                            className="ref-approve-btn"
                                                        >
                                                            <CheckCircle size={12} /> Approve
                                                        </button>
                                                        <button
                                                            onClick={() => handleAction(r.id, 'Rejected')}
                                                            aria-label={`Reject refund ${r.id}`}
                                                            style={{
                                                                padding: '5px 10px', borderRadius: 'var(--radius-sm)',
                                                                background: 'rgba(235,87,87,0.15)', border: 'none',
                                                                color: 'var(--color-error)', cursor: 'pointer',
                                                                fontSize: '0.75rem', fontWeight: 700, fontFamily: 'Inter, sans-serif',
                                                                display: 'flex', alignItems: 'center', gap: '3px',
                                                                transition: 'background 0.2s',
                                                            }}
                                                            className="ref-reject-btn"
                                                        >
                                                            <XCircle size={12} /> Reject
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ── Detail Modal ── */}
            {detail && (
                <div
                    role="dialog" aria-modal="true" aria-label={`Refund ${detail.id} detail`}
                    style={{
                        position: 'fixed', inset: 0, zIndex: 9999,
                        background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(4px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
                    }}
                    onClick={e => { if (e.target === e.currentTarget) setDetail(null); }}
                >
                    <div style={{
                        background: 'var(--color-admin-card)',
                        border: '1px solid var(--color-admin-border)',
                        borderRadius: 'var(--radius-xl)',
                        maxWidth: '440px', width: '100%',
                        boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
                    }}>
                        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--color-admin-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ font: '700 1rem/1 Inter, sans-serif', color: 'var(--color-admin-text)' }}>Refund {detail.id}</h2>
                            <button onClick={() => setDetail(null)} style={{ background: 'none', border: 'none', color: 'var(--color-admin-muted)', cursor: 'pointer', fontSize: '1.4rem', lineHeight: 1 }} aria-label="Close">×</button>
                        </div>
                        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {[
                                { label: 'Order', value: detail.orderId },
                                { label: 'Customer', value: detail.customer },
                                { label: 'Amount', value: `₹${detail.amount.toLocaleString()}` },
                                { label: 'Date', value: new Date(detail.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) },
                                { label: 'Status', value: detail.status },
                            ].map(row => (
                                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
                                    <span style={{ color: 'var(--color-admin-muted)', fontWeight: 500 }}>{row.label}</span>
                                    <span style={{ fontWeight: 700, color: 'var(--color-admin-text)', textAlign: 'right', maxWidth: '240px' }}>{row.value}</span>
                                </div>
                            ))}
                            <div>
                                <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-admin-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Reason</div>
                                <div style={{ fontSize: '0.88rem', color: 'var(--color-admin-text)', lineHeight: 1.65, background: 'var(--color-admin-bg)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-admin-border)' }}>
                                    {detail.reason}
                                </div>
                            </div>
                            {detail.status === 'Pending' && (
                                <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                                    <button onClick={() => handleAction(detail.id, 'Approved')} className="btn btn-success" style={{ flex: 1 }}>
                                        <CheckCircle size={15} /> Approve Refund
                                    </button>
                                    <button
                                        onClick={() => handleAction(detail.id, 'Rejected')}
                                        style={{ flex: 1, padding: '10px 20px', borderRadius: 'var(--radius-pill)', background: 'rgba(235,87,87,0.15)', border: '2px solid var(--color-error)', color: 'var(--color-error)', fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', transition: 'all 0.2s' }}
                                    >
                                        <XCircle size={15} /> Reject
                                    </button>
                                </div>
                            )}
                            {detail.status !== 'Pending' && (
                                <div style={{ textAlign: 'center', padding: '12px', background: detail.status === 'Approved' ? 'rgba(39,174,96,0.1)' : 'rgba(235,87,87,0.1)', borderRadius: 'var(--radius-md)', border: `1px solid ${detail.status === 'Approved' ? 'rgba(39,174,96,0.3)' : 'rgba(235,87,87,0.3)'}` }}>
                                    <span style={{ fontWeight: 700, color: detail.status === 'Approved' ? 'var(--color-success)' : 'var(--color-error)' }}>
                                        {detail.status === 'Approved' ? '✓ This refund has been approved' : '✗ This refund has been rejected'}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <style>{`
        .ref-view-btn:hover    { background: rgba(107,122,153,0.2) !important; }
        .ref-approve-btn:hover { background: rgba(39,174,96,0.25) !important; }
        .ref-reject-btn:hover  { background: rgba(235,87,87,0.25) !important; }
      `}</style>
        </div>
    );
}
