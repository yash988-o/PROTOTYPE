'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ShoppingCart, User, Search, X, Menu, ChevronDown } from 'lucide-react';
import { useCart } from '@/lib/context/CartContext';

const navLinks = [
    { label: 'Health Devices', href: '/category/health-devices' },
    { label: 'Supplements', href: '/category/supplements' },
    { label: 'Skin Care', href: '/category/skin-care' },
    { label: 'Kids Care', href: '/category/kids-care' },
    { label: 'Contact Us', href: '/contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeLink, setActiveLink] = useState('');
    const searchRef = useRef<HTMLInputElement>(null);
    const { totalItems } = useCart();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (searchOpen) searchRef.current?.focus();
    }, [searchOpen]);

    // close mobile drawer on resize
    useEffect(() => {
        const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    return (
        <>
            <header
                role="banner"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                    height: scrolled ? 'var(--navbar-height-shrunk)' : 'var(--navbar-height)',
                    background: scrolled ? 'rgba(244,247,251,0.88)' : 'rgba(244,247,251,0.98)',
                    backdropFilter: scrolled ? 'blur(18px)' : 'none',
                    WebkitBackdropFilter: scrolled ? 'blur(18px)' : 'none',
                    borderBottom: `1px solid ${scrolled ? 'var(--color-border)' : 'transparent'}`,
                    boxShadow: scrolled ? 'var(--shadow-md)' : 'none',
                    transition: 'height 0.3s ease, background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                }}
            >
                <div className="container-xl" style={{ height: '100%', display: 'flex', alignItems: 'center', gap: '24px' }}>

                    {/* ── Logo ─────────────────────────────────────── */}
                    <Link
                        href="/"
                        aria-label="Sanjivani Clinic — Home"
                        style={{
                            textDecoration: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            lineHeight: 1.1,
                            minWidth: 'fit-content',
                            marginRight: '8px',
                        }}
                    >
                        <span style={{
                            fontSize: '1.2rem',
                            fontWeight: 800,
                            color: 'var(--color-primary)',
                            letterSpacing: '-0.03em',
                        }}>
                            Sanjivani
                        </span>
                        <span style={{
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            color: 'var(--color-success)',
                            letterSpacing: '0.18em',
                            textTransform: 'uppercase',
                        }}>
                            Clinic
                        </span>
                    </Link>

                    {/* ── Nav Links (desktop) ──────────────────────── */}
                    <nav
                        role="navigation"
                        aria-label="Main navigation"
                        style={{
                            display: 'flex',
                            gap: '4px',
                            flex: 1,
                            alignItems: 'center',
                        }}
                        className="hide-mobile"
                    >
                        {navLinks.map(link => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setActiveLink(link.href)}
                                style={{
                                    padding: '8px 14px',
                                    fontSize: '0.875rem',
                                    fontWeight: 500,
                                    color: activeLink === link.href ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                                    textDecoration: 'none',
                                    borderRadius: '8px',
                                    transition: 'color 0.2s, background 0.2s',
                                    position: 'relative',
                                    whiteSpace: 'nowrap',
                                }}
                                className="nav-link"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* ── Right Controls ───────────────────────────── */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto' }}>

                        {/* Search bar (desktop) */}
                        <div
                            className="hide-mobile"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                background: 'white',
                                border: '1.5px solid var(--color-border)',
                                borderRadius: 'var(--radius-pill)',
                                padding: '6px 14px',
                                gap: '8px',
                                width: searchOpen ? '220px' : '140px',
                                transition: 'width 0.3s ease, box-shadow 0.2s',
                                boxShadow: searchOpen ? '0 0 0 3px rgba(47,128,237,0.12)' : 'none',
                                borderColor: searchOpen ? 'var(--color-primary)' : 'var(--color-border)',
                            }}
                        >
                            <Search size={15} color="var(--color-text-muted)" strokeWidth={2} />
                            <input
                                ref={searchRef}
                                type="search"
                                id="navbar-search"
                                placeholder="Search medicines…"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                onFocus={() => setSearchOpen(true)}
                                onBlur={() => { if (!searchQuery) setSearchOpen(false); }}
                                style={{
                                    border: 'none',
                                    outline: 'none',
                                    fontSize: '0.82rem',
                                    color: 'var(--color-text-primary)',
                                    background: 'transparent',
                                    width: '100%',
                                    fontFamily: 'Inter, sans-serif',
                                }}
                                aria-label="Search medicines"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => { setSearchQuery(''); setSearchOpen(false); }}
                                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                                    aria-label="Clear search"
                                >
                                    <X size={13} color="var(--color-text-muted)" />
                                </button>
                            )}
                        </div>

                        {/* Cart */}
                        <Link
                            href="/cart"
                            id="navbar-cart"
                            aria-label={`Cart, ${totalItems} items`}
                            style={{
                                position: 'relative',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: 'white',
                                border: '1.5px solid var(--color-border)',
                                color: 'var(--color-text-secondary)',
                                textDecoration: 'none',
                                transition: 'all 0.2s',
                            }}
                            className="icon-btn"
                        >
                            <ShoppingCart size={18} strokeWidth={1.8} />
                            {totalItems > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: '-4px',
                                    right: '-4px',
                                    background: 'var(--color-primary)',
                                    color: 'white',
                                    fontSize: '0.65rem',
                                    fontWeight: 700,
                                    width: '18px',
                                    height: '18px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    border: '2px solid var(--color-bg)',
                                }}>
                                    {totalItems > 9 ? '9+' : totalItems}
                                </span>
                            )}
                        </Link>

                        {/* Profile */}
                        <Link
                            href="/profile"
                            id="navbar-profile"
                            aria-label="My account"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: 'white',
                                border: '1.5px solid var(--color-border)',
                                color: 'var(--color-text-secondary)',
                                textDecoration: 'none',
                                transition: 'all 0.2s',
                            }}
                            className="icon-btn"
                        >
                            <User size={18} strokeWidth={1.8} />
                        </Link>

                        {/* Hamburger (mobile) */}
                        <button
                            id="mobile-menu-btn"
                            aria-label="Open menu"
                            aria-expanded={mobileOpen}
                            onClick={() => setMobileOpen(true)}
                            style={{
                                display: 'none',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: 'white',
                                border: '1.5px solid var(--color-border)',
                                cursor: 'pointer',
                                color: 'var(--color-text-secondary)',
                            }}
                            className="show-mobile"
                        >
                            <Menu size={18} strokeWidth={2} />
                        </button>
                    </div>
                </div>
            </header>

            {/* ── Mobile Drawer ──────────────────────────────── */}
            {/* Backdrop */}
            <div
                aria-hidden={!mobileOpen}
                onClick={() => setMobileOpen(false)}
                style={{
                    position: 'fixed',
                    inset: 0,
                    background: 'rgba(15,23,41,0.5)',
                    zIndex: 1100,
                    opacity: mobileOpen ? 1 : 0,
                    pointerEvents: mobileOpen ? 'auto' : 'none',
                    transition: 'opacity 0.3s ease',
                    backdropFilter: 'blur(4px)',
                }}
            />
            {/* Drawer */}
            <aside
                role="dialog"
                aria-label="Mobile navigation"
                aria-modal="true"
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    bottom: 0,
                    width: '280px',
                    background: 'white',
                    zIndex: 1200,
                    transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)',
                    transition: 'transform 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
                    boxShadow: 'var(--shadow-xl)',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '24px',
                    gap: '8px',
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                    <div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-primary)', letterSpacing: '-0.02em' }}>Sanjivani</div>
                        <div style={{ fontSize: '0.65rem', fontWeight: 600, color: 'var(--color-success)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Clinic</div>
                    </div>
                    <button
                        onClick={() => setMobileOpen(false)}
                        aria-label="Close menu"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: '4px' }}
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Search in drawer */}
                <div style={{ display: 'flex', alignItems: 'center', background: 'var(--color-bg)', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-pill)', padding: '8px 14px', gap: '8px', marginBottom: '8px' }}>
                    <Search size={15} color="var(--color-text-muted)" />
                    <input
                        type="search"
                        placeholder="Search medicines…"
                        style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: '0.85rem', width: '100%', fontFamily: 'Inter, sans-serif', color: 'var(--color-text-primary)' }}
                        aria-label="Search in mobile menu"
                    />
                </div>

                {navLinks.map(link => (
                    <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        style={{
                            display: 'block',
                            padding: '13px 16px',
                            fontSize: '0.95rem',
                            fontWeight: 500,
                            color: 'var(--color-text-primary)',
                            textDecoration: 'none',
                            borderRadius: 'var(--radius-md)',
                            transition: 'background 0.2s, color 0.2s',
                        }}
                        className="mobile-nav-link"
                    >
                        {link.label}
                    </Link>
                ))}

                <div style={{ marginTop: 'auto', borderTop: '1px solid var(--color-border)', paddingTop: '20px', display: 'flex', gap: '12px' }}>
                    <Link href="/profile" onClick={() => setMobileOpen(false)} className="btn btn-outline btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
                        Profile
                    </Link>
                    <Link href="/cart" onClick={() => setMobileOpen(false)} className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
                        Cart {totalItems > 0 && `(${totalItems})`}
                    </Link>
                </div>
            </aside>

            {/* Inline styles for hover/show-hide */}
            <style>{`
        .hide-mobile { display: flex; }
        .show-mobile { display: none !important; }
        @media (max-width: 1023px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        .nav-link:hover { background: rgba(47,128,237,0.07) !important; color: var(--color-primary) !important; }
        .icon-btn:hover { border-color: var(--color-primary) !important; color: var(--color-primary) !important; background: rgba(47,128,237,0.05) !important; }
        .mobile-nav-link:hover { background: var(--color-bg) !important; color: var(--color-primary) !important; }
      `}</style>

            {/* Spacer */}
            <div style={{ height: 'var(--navbar-height)' }} aria-hidden="true" />
        </>
    );
}
