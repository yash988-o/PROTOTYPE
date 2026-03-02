'use client';
import React from 'react';
import Link from 'next/link';
import { Trash2, Minus, Plus, ShoppingBag, ChevronRight, Tag } from 'lucide-react';
import { useCart } from '@/lib/context/CartContext';

export default function CartPage() {
    const { items, removeItem, updateQty, subtotal, clearCart } = useCart();

    const shipping = subtotal >= 499 ? 0 : 49;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + shipping + tax;

    if (items.length === 0) {
        return (
            <main>
                <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px', textAlign: 'center', padding: '40px' }}>
                    <div style={{ fontSize: '5rem' }}>🛒</div>
                    <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Your cart is empty</h1>
                    <p style={{ color: 'var(--color-text-secondary)', maxWidth: '340px' }}>
                        Looks like you haven&apos;t added anything to your cart yet. Browse our products and find what you need.
                    </p>
                    <Link href="/category/health-devices" className="btn btn-primary btn-lg" style={{ marginTop: '8px' }}>
                        <ShoppingBag size={18} /> Start Shopping
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main>
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" style={{ background: 'white', borderBottom: '1px solid var(--color-border)', padding: '12px 0' }}>
                <div className="container-xl" style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                    <Link href="/" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Home</Link>
                    <ChevronRight size={14} />
                    <span style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>Shopping Cart</span>
                </div>
            </nav>

            <section className="section-padding" aria-label="Shopping cart">
                <div className="container-xl">
                    <h1 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', fontWeight: 800, marginBottom: '32px', letterSpacing: '-0.02em' }}>
                        Shopping Cart <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--color-text-muted)' }}>({items.length} {items.length === 1 ? 'item' : 'items'})</span>
                    </h1>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 360px',
                        gap: '32px',
                        alignItems: 'flex-start',
                    }} className="cart-grid">

                        {/* ── Left: Item list ── */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {items.map(({ product, quantity }) => (
                                <div
                                    key={product.id}
                                    style={{
                                        background: 'white',
                                        borderRadius: 'var(--radius-lg)',
                                        border: '1px solid var(--color-border)',
                                        padding: '20px',
                                        display: 'flex',
                                        gap: '20px',
                                        alignItems: 'center',
                                        boxShadow: 'var(--shadow-sm)',
                                    }}
                                >
                                    {/* Image */}
                                    <div style={{
                                        width: '90px',
                                        height: '90px',
                                        borderRadius: 'var(--radius-md)',
                                        background: 'linear-gradient(135deg, #f8faff, #eef4ff)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                        border: '1px solid var(--color-border)',
                                        overflow: 'hidden',
                                    }}>
                                        <img src={product.image} alt={product.name} style={{ width: '64px', height: '64px', objectFit: 'contain' }} />
                                    </div>

                                    {/* Details */}
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{product.category}</span>
                                        <Link href={`/product/${product.slug}`} style={{ textDecoration: 'none' }}>
                                            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-text-primary)', marginTop: '3px', lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {product.name}
                                            </div>
                                        </Link>
                                        <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '3px' }}>SKU: {product.sku}</div>

                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px', flexWrap: 'wrap', gap: '12px' }}>
                                            {/* Qty */}
                                            <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-pill)', overflow: 'hidden' }}>
                                                <button
                                                    onClick={() => quantity > 1 ? updateQty(product.id, quantity - 1) : removeItem(product.id)}
                                                    aria-label="Decrease quantity"
                                                    style={{ width: '32px', height: '32px', border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                                >
                                                    <Minus size={12} strokeWidth={2.5} />
                                                </button>
                                                <span style={{ minWidth: '32px', textAlign: 'center', fontWeight: 700, fontSize: '0.9rem' }}>{quantity}</span>
                                                <button
                                                    onClick={() => updateQty(product.id, quantity + 1)}
                                                    aria-label="Increase quantity"
                                                    style={{ width: '32px', height: '32px', border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                                >
                                                    <Plus size={12} strokeWidth={2.5} />
                                                </button>
                                            </div>

                                            {/* Price */}
                                            <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--color-text-primary)' }}>
                                                ₹{(product.price * quantity).toLocaleString()}
                                            </div>

                                            {/* Remove */}
                                            <button
                                                onClick={() => removeItem(product.id)}
                                                aria-label={`Remove ${product.name} from cart`}
                                                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: '4px', borderRadius: 'var(--radius-sm)', transition: 'color 0.2s' }}
                                                className="remove-btn"
                                            >
                                                <Trash2 size={16} strokeWidth={1.8} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Continue shopping + clear */}
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '8px' }}>
                                <Link href="/category/health-devices" className="btn btn-outline btn-sm">
                                    ← Continue Shopping
                                </Link>
                                <button onClick={clearCart} className="btn btn-sm" style={{ background: 'white', border: '1.5px solid var(--color-border)', color: 'var(--color-error)', fontWeight: 600, cursor: 'pointer', borderRadius: 'var(--radius-pill)', padding: '7px 16px', fontSize: '0.82rem' }}>
                                    Clear Cart
                                </button>
                            </div>
                        </div>

                        {/* ── Right: Order Summary ── */}
                        <aside
                            aria-label="Order summary"
                            style={{
                                background: 'white',
                                borderRadius: 'var(--radius-xl)',
                                border: '1px solid var(--color-border)',
                                boxShadow: 'var(--shadow-md)',
                                position: 'sticky',
                                top: 'calc(var(--navbar-height-shrunk) + 24px)',
                                overflow: 'hidden',
                            }}
                        >
                            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--color-border)', fontWeight: 700, fontSize: '1rem' }}>
                                Order Summary
                            </div>
                            <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                {/* Coupon */}
                                <div style={{ display: 'flex', gap: '8px', marginBottom: '4px' }}>
                                    <input
                                        type="text"
                                        placeholder="Coupon code"
                                        className="input-base"
                                        style={{ flex: 1, padding: '8px 12px', fontSize: '0.82rem' }}
                                        aria-label="Enter coupon code"
                                    />
                                    <button className="btn btn-outline btn-sm" style={{ flexShrink: 0 }}>
                                        <Tag size={13} /> Apply
                                    </button>
                                </div>

                                {/* Breakdown */}
                                {[
                                    { label: 'Subtotal', value: `₹${subtotal.toLocaleString()}` },
                                    { label: 'Shipping', value: shipping === 0 ? '🎉 Free' : `₹${shipping}` },
                                    { label: 'GST (5%)', value: `₹${tax}` },
                                ].map(row => (
                                    <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
                                        <span>{row.label}</span>
                                        <span style={{ fontWeight: 600, color: row.label === 'Shipping' && shipping === 0 ? 'var(--color-success)' : 'var(--color-text-primary)' }}>
                                            {row.value}
                                        </span>
                                    </div>
                                ))}

                                <div style={{ borderTop: '2px solid var(--color-border)', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 800 }}>
                                    <span>Total</span>
                                    <span style={{ color: 'var(--color-primary)' }}>₹{total.toLocaleString()}</span>
                                </div>

                                {shipping > 0 && (
                                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', background: 'rgba(47,128,237,0.05)', padding: '8px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(47,128,237,0.12)' }}>
                                        💡 Add ₹{(499 - subtotal)} more to get free delivery!
                                    </p>
                                )}

                                <button
                                    className="btn btn-primary btn-lg"
                                    style={{ width: '100%', marginTop: '4px' }}
                                    id="checkout-btn"
                                    aria-label="Proceed to checkout"
                                >
                                    Proceed to Checkout →
                                </button>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '4px' }}>
                                    {['🔒 Secure 256-bit SSL payment', '✓ 7-day easy returns', '✓ Genuine products guaranteed'].map(t => (
                                        <div key={t} style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>{t}</div>
                                    ))}
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <style>{`
        @media (max-width: 900px) {
          .cart-grid { grid-template-columns: 1fr !important; }
        }
        .remove-btn:hover { color: var(--color-error) !important; }
      `}</style>
        </main>
    );
}
