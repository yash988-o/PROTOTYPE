'use client';
import React, { useState } from 'react';
import { notFound } from 'next/navigation';
import { Star, ShoppingCart, Heart, Minus, Plus, ChevronRight, Shield, Truck, RotateCcw } from 'lucide-react';
import { getProductBySlug, products } from '@/lib/data/products';
import { useCart } from '@/lib/context/CartContext';
import ProductCard from '@/components/ui/ProductCard';

const tabs = ['Description', 'Specifications', 'Usage', 'Reviews'] as const;
type Tab = typeof tabs[number];

const sampleReviews = [
    { name: 'Amit V.', rating: 5, date: 'Feb 2026', text: 'Excellent product, exactly as described. Very fast delivery and well-packaged.' },
    { name: 'Sneha R.', rating: 4, date: 'Jan 2026', text: 'Good quality. Works as expected. Would recommend to family and friends.' },
    { name: 'Dr. P.K.', rating: 5, date: 'Jan 2026', text: 'Highly satisfied with accuracy and build quality. Purchased multiple times.' },
];

interface ProductDetailClientProps {
    slug: string;
}

export default function ProductDetailClient({ slug }: ProductDetailClientProps) {
    const product = getProductBySlug(slug);
    if (!product) notFound();

    const { addItem } = useCart();
    const [qty, setQty] = useState(1);
    const [activeTab, setActiveTab] = useState<Tab>('Description');
    const [added, setAdded] = useState(false);

    const related = products.filter(p => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 4);

    const handleAddToCart = () => {
        addItem(product, qty);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
        <main>
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" style={{ background: 'white', borderBottom: '1px solid var(--color-border)', padding: '12px 0' }}>
                <div className="container-xl" style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                    <a href="/" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Home</a>
                    <ChevronRight size={14} />
                    <a href={`/category/${product.categorySlug}`} style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>{product.category}</a>
                    <ChevronRight size={14} />
                    <span style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>{product.name}</span>
                </div>
            </nav>

            {/* Product Section */}
            <section className="section-padding" aria-label="Product details">
                <div className="container-xl">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '56px',
                        alignItems: 'flex-start',
                    }} className="product-detail-grid">

                        {/* ── Left: Images ── */}
                        <div>
                            {/* Main image */}
                            <div style={{
                                background: 'linear-gradient(135deg, #f8faff 0%, #eef4ff 100%)',
                                borderRadius: 'var(--radius-xl)',
                                height: '400px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '1px solid var(--color-border)',
                                marginBottom: '16px',
                                overflow: 'hidden',
                            }}>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    style={{ width: '220px', height: '220px', objectFit: 'contain' }}
                                />
                            </div>
                            {/* Thumbnails (shown even if same) */}
                            <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '4px' }}>
                                {[product.image, product.image, product.image].map((img, i) => (
                                    <div key={i} style={{
                                        width: '80px',
                                        height: '80px',
                                        borderRadius: 'var(--radius-md)',
                                        border: i === 0 ? '2px solid var(--color-primary)' : '2px solid var(--color-border)',
                                        background: '#f8faff',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                        cursor: 'pointer',
                                        overflow: 'hidden',
                                    }}>
                                        <img src={img} alt="" style={{ width: '54px', height: '54px', objectFit: 'contain' }} aria-hidden={i > 0} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ── Right: Details ── */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                            {/* Category + SKU */}
                            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                <span className="badge badge-blue">{product.category}</span>
                                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>SKU: {product.sku}</span>
                            </div>

                            {/* Name */}
                            <h1 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                                {product.name}
                            </h1>

                            {/* Rating */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div className="stars">
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <span key={s} style={{ color: s <= Math.round(product.rating) ? '#F8B932' : '#E2E8F2' }}>★</span>
                                    ))}
                                </div>
                                <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>{product.rating}</span>
                                <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>({product.reviewCount.toLocaleString()} reviews)</span>
                            </div>

                            {/* Price */}
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                                <span style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>
                                    ₹{product.price.toLocaleString()}
                                </span>
                                {product.originalPrice && (
                                    <>
                                        <span style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString()}</span>
                                        <span className="badge badge-blue" style={{ fontWeight: 700 }}>{discount}% OFF</span>
                                    </>
                                )}
                            </div>

                            {/* Stock */}
                            <div>
                                {product.inStock
                                    ? <span className="badge badge-green">✓ In Stock ({product.stockCount} units)</span>
                                    : <span className="badge badge-red">✗ Out of Stock</span>
                                }
                            </div>

                            {/* Short description */}
                            <p style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, borderLeft: '3px solid var(--color-primary)', paddingLeft: '14px' }}>
                                {product.shortDescription}
                            </p>

                            {/* Quantity selector */}
                            <div>
                                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '10px' }}>
                                    Quantity
                                </label>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-pill)', width: 'fit-content', overflow: 'hidden' }}>
                                    <button
                                        aria-label="Decrease quantity"
                                        onClick={() => setQty(q => Math.max(1, q - 1))}
                                        style={{
                                            width: '40px',
                                            height: '42px',
                                            border: 'none',
                                            background: 'transparent',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--color-text-secondary)',
                                            transition: 'background 0.2s',
                                        }}
                                        className="qty-btn"
                                    >
                                        <Minus size={14} strokeWidth={2.5} />
                                    </button>
                                    <span style={{
                                        minWidth: '44px',
                                        textAlign: 'center',
                                        fontWeight: 700,
                                        fontSize: '1rem',
                                        color: 'var(--color-text-primary)',
                                    }}>
                                        {qty}
                                    </span>
                                    <button
                                        aria-label="Increase quantity"
                                        onClick={() => setQty(q => Math.min(product.stockCount, q + 1))}
                                        style={{
                                            width: '40px',
                                            height: '42px',
                                            border: 'none',
                                            background: 'transparent',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--color-text-secondary)',
                                            transition: 'background 0.2s',
                                        }}
                                        className="qty-btn"
                                    >
                                        <Plus size={14} strokeWidth={2.5} />
                                    </button>
                                </div>
                            </div>

                            {/* Actions */}
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                <button
                                    onClick={handleAddToCart}
                                    disabled={!product.inStock}
                                    className="btn btn-primary btn-lg"
                                    style={{
                                        flex: 1,
                                        minWidth: '160px',
                                        background: added ? 'var(--color-success)' : undefined,
                                        borderColor: added ? 'var(--color-success)' : undefined,
                                        transition: 'all 0.3s',
                                    }}
                                    id="add-to-cart-btn"
                                    aria-label={`Add ${product.name} to cart`}
                                >
                                    <ShoppingCart size={18} />
                                    {added ? '✓ Added!' : 'Add to Cart'}
                                </button>
                                <button
                                    aria-label="Add to wishlist"
                                    style={{
                                        width: '52px',
                                        height: '52px',
                                        borderRadius: 'var(--radius-pill)',
                                        border: '2px solid var(--color-border)',
                                        background: 'white',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        color: 'var(--color-text-muted)',
                                        transition: 'all 0.2s',
                                        flexShrink: 0,
                                    }}
                                    className="wishlist-large-btn"
                                >
                                    <Heart size={20} strokeWidth={1.8} />
                                </button>
                            </div>

                            {/* Mini guarantees */}
                            <div style={{
                                display: 'flex',
                                gap: '16px',
                                flexWrap: 'wrap',
                                paddingTop: '16px',
                                borderTop: '1px solid var(--color-border)',
                            }}>
                                {[
                                    { icon: <Shield size={14} />, text: 'Genuine Product' },
                                    { icon: <Truck size={14} />, text: 'Free delivery ₹499+' },
                                    { icon: <RotateCcw size={14} />, text: '7-day return' },
                                ].map(g => (
                                    <div key={g.text} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
                                        <span style={{ color: 'var(--color-success)' }}>{g.icon}</span>
                                        {g.text}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Tabs Section ───────────────────────────────────────── */}
            <section style={{ background: 'white', borderTop: '1px solid var(--color-border)' }} aria-label="Product information tabs">
                <div className="container-xl">
                    {/* Tab bar */}
                    <div style={{
                        display: 'flex',
                        borderBottom: '1px solid var(--color-border)',
                        overflowX: 'auto',
                    }} role="tablist">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                role="tab"
                                aria-selected={activeTab === tab}
                                id={`tab-${tab.toLowerCase()}`}
                                aria-controls={`panel-${tab.toLowerCase()}`}
                                onClick={() => setActiveTab(tab)}
                                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Tab panels */}
                    <div style={{ padding: '36px 0 48px' }}>

                        {activeTab === 'Description' && (
                            <div
                                id="panel-description"
                                role="tabpanel"
                                aria-labelledby="tab-description"
                                style={{ maxWidth: '640px', color: 'var(--color-text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}
                            >
                                {product.description}
                            </div>
                        )}

                        {activeTab === 'Specifications' && (
                            <div id="panel-specifications" role="tabpanel" aria-labelledby="tab-specifications" style={{ maxWidth: '540px' }}>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <tbody>
                                        {product.specifications.map(spec => (
                                            <tr key={spec.label} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                                <td style={{ padding: '12px 0', fontWeight: 600, fontSize: '0.88rem', color: 'var(--color-text-secondary)', width: '40%' }}>{spec.label}</td>
                                                <td style={{ padding: '12px 0', fontSize: '0.88rem', color: 'var(--color-text-primary)' }}>{spec.value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {activeTab === 'Usage' && (
                            <div id="panel-usage" role="tabpanel" aria-labelledby="tab-usage" style={{ maxWidth: '540px' }}>
                                <div style={{
                                    background: 'rgba(47,128,237,0.05)',
                                    border: '1px solid rgba(47,128,237,0.15)',
                                    borderRadius: 'var(--radius-lg)',
                                    padding: '24px',
                                    fontSize: '0.92rem',
                                    color: 'var(--color-text-secondary)',
                                    lineHeight: 1.8,
                                    display: 'flex',
                                    gap: '14px',
                                }}>
                                    <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>📋</span>
                                    <div>
                                        <div style={{ fontWeight: 700, color: 'var(--color-primary)', marginBottom: '8px' }}>Instructions for Use</div>
                                        {product.usage}
                                    </div>
                                </div>
                                <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', marginTop: '16px' }}>
                                    ⚠️ Consult your physician or pharmacist before use. Keep out of reach of children.
                                </p>
                            </div>
                        )}

                        {activeTab === 'Reviews' && (
                            <div id="panel-reviews" role="tabpanel" aria-labelledby="tab-reviews">
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
                                    {sampleReviews.map((r, i) => (
                                        <div key={i} className="card" style={{ padding: '20px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                                <div>
                                                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{r.name}</div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{r.date}</div>
                                                </div>
                                                <div className="stars" style={{ fontSize: '0.85rem' }}>{'★'.repeat(r.rating)}</div>
                                            </div>
                                            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>{r.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {related.length > 0 && (
                <section className="section-padding" aria-label="Related products">
                    <div className="container-xl">
                        <h2 className="section-heading" style={{ marginBottom: '32px' }}>You May Also Like</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
                            {related.map(p => <ProductCard key={p.id} product={p} />)}
                        </div>
                    </div>
                </section>
            )}

            <style>{`
        @media (max-width: 768px) {
          .product-detail-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
        .qty-btn:hover { background: var(--color-bg) !important; }
        .wishlist-large-btn:hover { border-color: #EB5757 !important; color: #EB5757 !important; }
      `}</style>
        </main>
    );
}
