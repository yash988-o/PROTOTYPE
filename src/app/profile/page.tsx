'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Package, MapPin, Settings, ChevronRight, Clock, CheckCircle, XCircle, Truck } from 'lucide-react';
import { orders } from '@/lib/data/orders';

const tabItems = [
    { id: 'orders', icon: <Package size={16} />, label: 'My Orders' },
    { id: 'addresses', icon: <MapPin size={16} />, label: 'Addresses' },
    { id: 'settings', icon: <Settings size={16} />, label: 'Settings' },
] as const;
type ProfileTab = typeof tabItems[number]['id'];

const statusIcon: Record<string, React.ReactNode> = {
    Delivered: <CheckCircle size={14} color="var(--color-success)" />,
    Shipped: <Truck size={14} color="var(--color-primary)" />,
    Processing: <Clock size={14} color="var(--color-warning)" />,
    Pending: <Clock size={14} color="var(--color-text-muted)" />,
    Cancelled: <XCircle size={14} color="var(--color-error)" />,
};
const statusClass: Record<string, string> = {
    Delivered: 'badge-green', Shipped: 'badge-blue', Processing: 'badge-orange', Pending: 'badge-orange', Cancelled: 'badge-red',
};

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState<ProfileTab>('orders');
    const [addresses, setAddresses] = useState([
        { id: 1, type: 'Home', addr: '12 Health Nagar, Mumbai — 400001', default: true },
        { id: 2, type: 'Office', addr: '5th Floor, Tech Park, Pune — 411004', default: false },
    ]);
    const [isEditingAddress, setIsEditingAddress] = useState<any>(null);
    const [showAddressForm, setShowAddressForm] = useState(false);

    const handleRemoveAddress = (id: number) => {
        setAddresses(addresses.filter(a => a.id !== id));
    };

    const handleSaveAddress = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const type = formData.get('type') as string;
        const addr = formData.get('addr') as string;

        if (isEditingAddress) {
            setAddresses(addresses.map(a => a.id === isEditingAddress.id ? { ...a, type, addr } : a));
        } else {
            setAddresses([...addresses, { id: Date.now(), type, addr, default: addresses.length === 0 }]);
        }
        setShowAddressForm(false);
        setIsEditingAddress(null);
    };

    return (
        <main>
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" style={{ background: 'white', borderBottom: '1px solid var(--color-border)', padding: '12px 0' }}>
                <div className="container-xl" style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                    <Link href="/" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Home</Link>
                    <ChevronRight size={14} />
                    <span style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>My Account</span>
                </div>
            </nav>

            <section className="section-padding" aria-label="User profile">
                <div className="container-xl">
                    <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '32px', alignItems: 'flex-start' }} className="profile-grid">

                        {/* ── Sidebar ── */}
                        <aside>
                            {/* Avatar card */}
                            <div className="card" style={{ padding: '28px', textAlign: 'center', marginBottom: '16px' }}>
                                <div style={{
                                    width: '72px', height: '72px', borderRadius: '50%',
                                    background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-success) 100%)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'white', fontWeight: 800, fontSize: '1.6rem', margin: '0 auto 14px',
                                }}>P</div>
                                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-text-primary)' }}>Priya Sharma</div>
                                <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>priya@email.com</div>
                            </div>

                            {/* Tab navigation */}
                            <div className="card" style={{ overflow: 'hidden', padding: 0 }}>
                                {tabItems.map(tab => (
                                    <button
                                        key={tab.id}
                                        role="tab"
                                        aria-selected={activeTab === tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        style={{
                                            width: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '12px',
                                            padding: '15px 20px',
                                            background: activeTab === tab.id ? 'rgba(47,128,237,0.07)' : 'transparent',
                                            borderTop: 'none',
                                            borderRight: 'none',
                                            borderLeft: activeTab === tab.id ? '3px solid var(--color-primary)' : '3px solid transparent',
                                            borderBottom: '1px solid var(--color-border)',
                                            cursor: 'pointer',
                                            fontSize: '0.9rem',
                                            fontWeight: activeTab === tab.id ? 700 : 500,
                                            color: activeTab === tab.id ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                                            fontFamily: 'Inter, sans-serif',
                                            transition: 'all 0.2s',
                                            textAlign: 'left',
                                        }}
                                    >
                                        {tab.icon} {tab.label}
                                    </button>
                                ))}
                            </div>
                        </aside>

                        {/* ── Main content ── */}
                        <div>
                            {/* ── Orders ── */}
                            {activeTab === 'orders' && (
                                <div>
                                    <h1 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '24px', letterSpacing: '-0.02em' }}>My Orders</h1>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                        {orders.map(order => (
                                            <div key={order.id} className="card" style={{ padding: '20px', hover: 'none' } as React.CSSProperties}>
                                                {/* Order header */}
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                                                    <div>
                                                        <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>{order.id}</div>
                                                        <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                                                            {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                        </div>
                                                    </div>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                                        <span className={`badge ${statusClass[order.status]}`} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                            {statusIcon[order.status]} {order.status}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Items */}
                                                {order.items.map(item => (
                                                    <div key={item.productId} style={{ display: 'flex', gap: '12px', alignItems: 'center', paddingBottom: '12px', borderBottom: '1px solid var(--color-border)', marginBottom: '12px' }}>
                                                        <img src={item.image} alt={item.name} style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', objectFit: 'contain', background: '#f8faff', border: '1px solid var(--color-border)' }} />
                                                        <div style={{ flex: 1 }}>
                                                            <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{item.name}</div>
                                                            <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>Qty: {item.quantity} × ₹{item.price.toLocaleString()}</div>
                                                        </div>
                                                        <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>₹{(item.price * item.quantity).toLocaleString()}</div>
                                                    </div>
                                                ))}

                                                {/* Total + actions */}
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                                                    <div style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
                                                        Total: <strong style={{ color: 'var(--color-text-primary)', fontSize: '1rem' }}>₹{order.total.toLocaleString()}</strong>
                                                    </div>
                                                    <div style={{ display: 'flex', gap: '10px' }}>
                                                        {order.status === 'Delivered' && (
                                                            <button className="btn btn-outline btn-sm">Reorder</button>
                                                        )}
                                                        <button className="btn btn-sm" style={{ background: 'var(--color-bg)', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-pill)', padding: '7px 14px', fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                                                            View Details
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ── Addresses ── */}
                            {activeTab === 'addresses' && (
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                                        <h1 style={{ fontSize: '1.3rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Saved Addresses</h1>
                                        <button className="btn btn-primary btn-sm" onClick={() => { setIsEditingAddress(null); setShowAddressForm(true); }}>+ Add New</button>
                                    </div>

                                    {showAddressForm && (
                                        <div className="card" style={{ padding: '24px', marginBottom: '24px', border: '2px solid var(--color-primary-light)' }}>
                                            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>{isEditingAddress ? 'Edit Address' : 'Add New Address'}</h3>
                                            <form onSubmit={handleSaveAddress}>
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                                    <div>
                                                        <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>Address Type (e.g. Home, Office)</label>
                                                        <input name="type" defaultValue={isEditingAddress?.type} required className="input-base" placeholder="Home" />
                                                    </div>
                                                    <div>
                                                        <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>Full Address</label>
                                                        <textarea name="addr" defaultValue={isEditingAddress?.addr} required className="input-base" style={{ minHeight: '80px', paddingTop: '10px' }} placeholder="123, Health Street, Mumbai..." />
                                                    </div>
                                                    <div style={{ display: 'flex', gap: '12px', marginTop: '4px' }}>
                                                        <button type="submit" className="btn btn-primary">{isEditingAddress ? 'Update' : 'Save'} Address</button>
                                                        <button type="button" className="btn btn-outline" onClick={() => setShowAddressForm(false)}>Cancel</button>
                                                    </div>
                                                </div>
                                            </form>
                                        </div>
                                    )}

                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                                        {addresses.map(a => (
                                            <div key={a.id} className="card" style={{ padding: '20px', position: 'relative' }}>
                                                {a.default && <span className="badge badge-blue" style={{ position: 'absolute', top: '14px', right: '14px' }}>Default</span>}
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                                                    <MapPin size={16} color="var(--color-primary)" />
                                                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{a.type}</span>
                                                </div>
                                                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>{a.addr}</p>
                                                <div style={{ display: 'flex', gap: '10px', marginTop: '14px' }}>
                                                    <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => { setIsEditingAddress(a); setShowAddressForm(true); }}>Edit</button>
                                                    {!a.default && <button className="btn btn-sm" style={{ flex: 1, background: 'var(--color-bg)', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-pill)', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.8rem', color: 'var(--color-error)' }} onClick={() => handleRemoveAddress(a.id)}>Remove</button>}
                                                </div>
                                            </div>
                                        ))}
                                        {addresses.length === 0 && !showAddressForm && (
                                            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px', color: 'var(--color-text-muted)' }}>
                                                No addresses found. Click "+ Add New" to add one.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* ── Settings ── */}
                            {activeTab === 'settings' && (
                                <div>
                                    <h1 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '24px', letterSpacing: '-0.02em' }}>Account Settings</h1>
                                    <div className="card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                        <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>Personal Information</h2>
                                        <form onSubmit={(e) => { e.preventDefault(); alert('Profile updated successfully!'); }}>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                                                {[
                                                    { label: 'First Name', value: 'Priya', type: 'text' },
                                                    { label: 'Last Name', value: 'Sharma', type: 'text' },
                                                    { label: 'Email', value: 'priya@email.com', type: 'email' },
                                                    { label: 'Phone', value: '+91 98765 43210', type: 'tel' },
                                                ].map(f => (
                                                    <div key={f.label}>
                                                        <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>{f.label}</label>
                                                        <input type={f.type} defaultValue={f.value} className="input-base" required />
                                                    </div>
                                                ))}
                                            </div>
                                            <div style={{ display: 'flex', gap: '12px' }}>
                                                <button type="submit" className="btn btn-primary">Save Changes</button>
                                                <button type="reset" className="btn btn-outline">Reset</button>
                                            </div>
                                        </form>
                                    </div>

                                    <div className="card" style={{ padding: '28px', marginTop: '20px' }}>
                                        <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '16px' }}>Change Password</h2>
                                        <form onSubmit={(e) => { e.preventDefault(); alert('Password updated!'); }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '380px' }}>
                                                {['Current Password', 'New Password', 'Confirm Password'].map(l => (
                                                    <div key={l}>
                                                        <label style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>{l}</label>
                                                        <input type="password" placeholder="••••••••" className="input-base" aria-label={l} required />
                                                    </div>
                                                ))}
                                                <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Update Password</button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <style>{`
        @media (max-width: 768px) {
          .profile-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </main>
    );
}
