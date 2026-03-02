'use client';
import React from 'react';
import Link from 'next/link';
import { Shield, Award, Lock, Truck, ArrowRight, Heart } from 'lucide-react';
import { categories, getFeaturedProducts } from '@/lib/data/products';
import ProductCard from '@/components/ui/ProductCard';

/* ── Trust Indicators ─────────────────────────────────────────── */
const trustItems = [
    { icon: <Shield size={28} strokeWidth={1.5} />, title: 'Genuine Medicines', sub: 'Sourced directly from manufacturers' },
    { icon: <Award size={28} strokeWidth={1.5} />, title: 'Licensed Pharmacy', sub: 'Fully certified & regulated' },
    { icon: <Lock size={28} strokeWidth={1.5} />, title: 'Secure Payments', sub: '256-bit SSL encryption' },
    { icon: <Truck size={28} strokeWidth={1.5} />, title: 'Nationwide Delivery', sub: 'Fast delivery across India' },
];

/* ── Why Choose Us ────────────────────────────────────────────── */
const whyPoints = [
    { emoji: '🔬', title: 'Clinically Verified Products', desc: 'Every product on our platform is verified for authenticity and quality standards.' },
    { emoji: '⚡', title: 'Express Delivery', desc: 'Get your medicines in as fast as 4 hours in select cities, and within 2 days pan-India.' },
    { emoji: '👨‍⚕️', title: 'Pharmacist Support', desc: 'Chat with our licensed pharmacists Monday–Saturday, 9am–7pm for guidance.' },
    { emoji: '♻️', title: 'Hassle-Free Returns', desc: '7-day return policy with no questions asked for eligible products.' },
];

/* ── Testimonials ─────────────────────────────────────────────── */
const testimonials = [
    { name: 'Priya Sharma', location: 'Mumbai', rating: 5, text: 'Excellent quality products and super-fast delivery. The Omron BP monitor I ordered arrived perfectly packaged within 24 hours. Highly recommend Sanjivani Clinic!' },
    { name: 'Dr. Rajesh P.', location: 'Bangalore', rating: 5, text: 'As a physician, I recommend Sanjivani Clinic to my patients for authentic medicines. The licensed pharmacy badge gives me confidence in every order.' },
    { name: 'Anjali Mehta', location: 'Delhi', rating: 4, text: 'Great selection of supplements and skincare. The interface is very easy to use. Will definitely shop here again for my family\'s needs.' },
];

export default function HomePage() {
    const featuredProducts = getFeaturedProducts();

    return (
        <main>
            {/* ━━━━━━━━━━━━━━━━━━ HERO ━━━━━━━━━━━━━━━━━━━━━ */}
            <section
                id="hero"
                aria-label="Hero section"
                style={{
                    background: 'linear-gradient(135deg, #F4F7FB 0%, #EBF4FF 50%, #F0FFF4 100%)',
                    padding: '72px 0 80px',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* Background decorations */}
                <div aria-hidden="true" style={{
                    position: 'absolute', inset: 0, pointerEvents: 'none',
                    backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(47,128,237,0.06) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(39,174,96,0.05) 0%, transparent 50%)',
                }} />

                <div className="container-xl" style={{ position: 'relative' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '64px',
                        alignItems: 'center',
                    }} className="hero-grid">

                        {/* Left: Copy */}
                        <div>
                            <span style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '6px 14px',
                                background: 'rgba(47,128,237,0.1)',
                                border: '1px solid rgba(47,128,237,0.2)',
                                borderRadius: 'var(--radius-pill)',
                                fontSize: '0.8rem',
                                fontWeight: 600,
                                color: 'var(--color-primary)',
                                marginBottom: '24px',
                            }}>
                                <span>🏥</span> India&apos;s Trusted Medical Pharmacy
                            </span>

                            <h1 style={{
                                fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)',
                                fontWeight: 900,
                                lineHeight: 1.15,
                                letterSpacing: '-0.03em',
                                color: 'var(--color-text-primary)',
                                marginBottom: '20px',
                            }}>
                                Healthcare You Can{' '}
                                <span style={{
                                    background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-success) 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}>
                                    Trust
                                </span>
                                , Every Time.
                            </h1>

                            <p style={{
                                fontSize: '1.05rem',
                                color: 'var(--color-text-secondary)',
                                lineHeight: 1.75,
                                marginBottom: '36px',
                                maxWidth: '480px',
                            }}>
                                Genuine medicines, licensed pharmacy, expert pharmacist support — delivered fast and safe to your doorstep across India.
                            </p>

                            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '40px' }}>
                                <Link href="/category/health-devices" className="btn btn-primary btn-lg">
                                    Shop Now <ArrowRight size={18} />
                                </Link>
                                <Link href="#categories" className="btn btn-outline btn-lg">
                                    Browse Categories
                                </Link>
                            </div>

                            {/* Mini stats */}
                            <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                                {[
                                    { value: '50,000+', label: 'Happy Customers' },
                                    { value: '2,000+', label: 'Products' },
                                    { value: '4.8★', label: 'Avg Rating' },
                                ].map(s => (
                                    <div key={s.label}>
                                        <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-primary)', letterSpacing: '-0.02em' }}>{s.value}</div>
                                        <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>{s.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Hero image */}
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
                            <div
                                aria-hidden="true"
                                style={{
                                    width: '420px',
                                    height: '420px',
                                    borderRadius: '50%',
                                    background: 'radial-gradient(circle, rgba(47,128,237,0.12) 0%, rgba(39,174,96,0.06) 60%, transparent 80%)',
                                    position: 'absolute',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                }}
                            />
                            <div className="animate-float" style={{ position: 'relative', zIndex: 1 }}>
                                <div style={{
                                    width: '340px',
                                    height: '340px',
                                    borderRadius: 'var(--radius-xl)',
                                    background: 'linear-gradient(135deg, rgba(47,128,237,0.08) 0%, rgba(39,174,96,0.1) 100%)',
                                    border: '1px solid rgba(47,128,237,0.15)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: 'var(--shadow-xl)',
                                    fontSize: '8rem',
                                }}>
                                    🏥
                                </div>

                                {/* Floating badge 1 */}
                                <div style={{
                                    position: 'absolute',
                                    top: '-12px',
                                    right: '-20px',
                                    background: 'white',
                                    borderRadius: 'var(--radius-md)',
                                    padding: '10px 14px',
                                    boxShadow: 'var(--shadow-lg)',
                                    border: '1px solid var(--color-border)',
                                    fontSize: '0.8rem',
                                    fontWeight: 700,
                                    color: 'var(--color-success)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                }}>
                                    <Shield size={14} /> 100% Genuine
                                </div>

                                {/* Floating badge 2 */}
                                <div style={{
                                    position: 'absolute',
                                    bottom: '-8px',
                                    left: '-20px',
                                    background: 'white',
                                    borderRadius: 'var(--radius-md)',
                                    padding: '10px 14px',
                                    boxShadow: 'var(--shadow-lg)',
                                    border: '1px solid var(--color-border)',
                                    fontSize: '0.8rem',
                                    fontWeight: 700,
                                    color: 'var(--color-primary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                }}>
                                    ⚡ 4-Hour Delivery
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <style>{`
          @media (max-width: 768px) {
            .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          }
        `}</style>
            </section>

            {/* ━━━━━━━━━━━━━━━━━━ TRUST INDICATORS ━━━━━━━━━ */}
            <section aria-label="Trust indicators" style={{ background: 'white', borderBottom: '1px solid var(--color-border)', borderTop: '1px solid var(--color-border)' }}>
                <div className="container-xl" style={{ padding: '32px 24px' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '24px',
                    }}>
                        {trustItems.map(item => (
                            <div
                                key={item.title}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '14px',
                                    padding: '12px 0',
                                }}
                            >
                                <div style={{
                                    width: '52px',
                                    height: '52px',
                                    borderRadius: 'var(--radius-md)',
                                    background: 'rgba(47,128,237,0.08)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--color-primary)',
                                    flexShrink: 0,
                                }}>
                                    {item.icon}
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--color-text-primary)' }}>{item.title}</div>
                                    <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>{item.sub}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ━━━━━━━━━━━━━━━━━━ CATEGORIES ━━━━━━━━━━━━━━━ */}
            <section id="categories" className="section-padding" aria-label="Product categories">
                <div className="container-xl">
                    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <h2 className="section-heading">Shop by Category</h2>
                        <p className="section-sub">Find exactly what you need across our curated medical categories</p>
                    </div>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: '24px',
                    }}>
                        {categories.map(cat => (
                            <Link
                                key={cat.slug}
                                href={`/category/${cat.slug}`}
                                style={{ textDecoration: 'none' }}
                            >
                                <article
                                    className="card"
                                    style={{
                                        padding: '32px 24px',
                                        textAlign: 'center',
                                        cursor: 'pointer',
                                        borderTop: `4px solid ${cat.color}`,
                                    }}
                                >
                                    <div style={{
                                        fontSize: '3rem',
                                        marginBottom: '16px',
                                        display: 'block',
                                    }}>
                                        {cat.icon}
                                    </div>
                                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '8px' }}>
                                        {cat.name}
                                    </h3>
                                    <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '14px' }}>
                                        {cat.description}
                                    </p>
                                    <span style={{
                                        fontSize: '0.78rem',
                                        fontWeight: 600,
                                        color: cat.color,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '4px',
                                    }}>
                                        {cat.count} products <ArrowRight size={13} />
                                    </span>
                                </article>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ━━━━━━━━━━━━━━━━━━ FEATURED PRODUCTS ━━━━━━━━ */}
            <section className="section-padding" style={{ background: 'white' }} aria-label="Featured products">
                <div className="container-xl">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
                        <div>
                            <h2 className="section-heading">Featured Products</h2>
                            <p className="section-sub">Handpicked by our pharmacists for quality and value</p>
                        </div>
                        <Link href="/category/health-devices" className="btn btn-outline btn-sm">
                            View All <ArrowRight size={14} />
                        </Link>
                    </div>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                        gap: '24px',
                    }}>
                        {featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}
                    </div>
                </div>
            </section>

            {/* ━━━━━━━━━━━━━━━━━━ WHY CHOOSE US ━━━━━━━━━━━━ */}
            <section className="section-padding" aria-label="Why choose Sanjivani Clinic">
                <div className="container-xl">
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '64px',
                        alignItems: 'center',
                    }} className="why-grid">

                        {/* Image / Visual */}
                        <div style={{ position: 'relative' }}>
                            <div style={{
                                borderRadius: 'var(--radius-xl)',
                                background: 'linear-gradient(135deg, #EBF4FF 0%, #F0FFF4 100%)',
                                height: '420px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '10rem',
                                boxShadow: 'var(--shadow-lg)',
                                border: '1px solid var(--color-border)',
                                position: 'relative',
                                overflow: 'hidden',
                            }}>
                                💊
                                <div aria-hidden="true" style={{
                                    position: 'absolute',
                                    inset: 0,
                                    background: 'radial-gradient(circle at 30% 70%, rgba(39,174,96,0.08) 0%, transparent 60%), radial-gradient(circle at 70% 30%, rgba(47,128,237,0.08) 0%, transparent 60%)',
                                }} />
                            </div>
                            {/* Decorative pill stats */}
                            <div style={{
                                position: 'absolute',
                                bottom: '-16px',
                                right: '-16px',
                                background: 'white',
                                borderRadius: 'var(--radius-lg)',
                                padding: '16px 20px',
                                boxShadow: 'var(--shadow-xl)',
                                border: '1px solid var(--color-border)',
                                minWidth: '160px',
                            }}>
                                <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--color-success)', letterSpacing: '-0.03em' }}>4.8 ★</div>
                                <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>Based on 12,000+ reviews</div>
                            </div>
                        </div>

                        {/* Points */}
                        <div>
                            <h2 className="section-heading" style={{ marginBottom: '12px' }}>Why Thousands Choose<br />Sanjivani Clinic</h2>
                            <p className="section-sub" style={{ marginBottom: '36px' }}>
                                We believe healthcare should be simple, trustworthy, and accessible. Here&apos;s how we make it happen.
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                                {whyPoints.map(p => (
                                    <div key={p.title} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                        <span style={{ fontSize: '1.8rem', lineHeight: 1, flexShrink: 0, marginTop: '2px' }}>{p.emoji}</span>
                                        <div>
                                            <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-text-primary)', marginBottom: '4px' }}>{p.title}</div>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>{p.desc}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div style={{ marginTop: '36px' }}>
                                <Link href="/category/health-devices" className="btn btn-primary">
                                    Explore Products <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <style>{`
          @media (max-width: 768px) {
            .why-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          }
        `}</style>
            </section>

            {/* ━━━━━━━━━━━━━━━━━━ TESTIMONIALS ━━━━━━━━━━━━━ */}
            <section className="section-padding" style={{ background: 'white' }} aria-label="Customer testimonials">
                <div className="container-xl">
                    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <h2 className="section-heading">What Our Customers Say</h2>
                        <p className="section-sub">Trusted by thousands of families across India</p>
                    </div>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '24px',
                    }}>
                        {testimonials.map((t, i) => (
                            <blockquote
                                key={i}
                                className="card"
                                style={{ padding: '28px', margin: 0, position: 'relative' }}
                            >
                                <div className="stars" style={{ marginBottom: '14px' }}>
                                    {'★'.repeat(t.rating)}
                                </div>
                                <p style={{
                                    fontSize: '0.9rem',
                                    color: 'var(--color-text-secondary)',
                                    lineHeight: 1.75,
                                    marginBottom: '20px',
                                    fontStyle: 'italic',
                                }}>
                                    &ldquo;{t.text}&rdquo;
                                </p>
                                <footer style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-success) 100%)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        fontWeight: 700,
                                        fontSize: '1rem',
                                        flexShrink: 0,
                                    }}>
                                        {t.name[0]}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--color-text-primary)' }}>{t.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{t.location}</div>
                                    </div>
                                </footer>
                            </blockquote>
                        ))}
                    </div>
                </div>
            </section>

            {/* ━━━━━━━━━━━━━━━━━━ CTA BANNER ━━━━━━━━━━━━━━━ */}
            <section
                aria-label="Call to action"
                style={{
                    background: 'linear-gradient(135deg, var(--color-primary) 0%, #1A5FB4 60%, #0F4A9E 100%)',
                    padding: '64px 0',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <div aria-hidden="true" style={{
                    position: 'absolute', inset: 0, pointerEvents: 'none',
                    backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.07) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(39,174,96,0.15) 0%, transparent 50%)',
                }} />
                <div className="container-xl" style={{ textAlign: 'center', position: 'relative' }}>
                    <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: 'white', marginBottom: '12px', letterSpacing: '-0.02em' }}>
                        Order medicines at your doorstep
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '28px', fontSize: '1rem' }}>
                        Free delivery on orders above ₹499. Express delivery available in select cities.
                    </p>
                    <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link href="/category/supplements" style={{
                            padding: '12px 28px',
                            background: 'white',
                            color: 'var(--color-primary)',
                            borderRadius: 'var(--radius-pill)',
                            fontWeight: 700,
                            textDecoration: 'none',
                            fontSize: '0.95rem',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                        }} className="cta-white-btn">
                            Shop Supplements
                        </Link>
                        <Link href="/contact" style={{
                            padding: '12px 28px',
                            background: 'rgba(255,255,255,0.15)',
                            color: 'white',
                            border: '2px solid rgba(255,255,255,0.4)',
                            borderRadius: 'var(--radius-pill)',
                            fontWeight: 600,
                            textDecoration: 'none',
                            fontSize: '0.95rem',
                            transition: 'all 0.2s',
                        }} className="cta-outline-btn">
                            Talk to a Pharmacist
                        </Link>
                    </div>
                </div>
                <style>{`
          .cta-white-btn:hover { transform: translateY(-2px) !important; box-shadow: 0 8px 24px rgba(0,0,0,0.2) !important; }
          .cta-outline-btn:hover { background: rgba(255,255,255,0.25) !important; }
        `}</style>
            </section>
        </main>
    );
}
