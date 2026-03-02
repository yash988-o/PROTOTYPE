'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard, Package, ShoppingCart, RotateCcw,
    Menu, X, ChevronRight, Bell, LogOut, Settings,
} from 'lucide-react';

const navItems = [
    { label: 'Dashboard', href: '/admin', icon: <LayoutDashboard size={18} /> },
    { label: 'Products', href: '/admin/products', icon: <Package size={18} /> },
    { label: 'Orders', href: '/admin/orders', icon: <ShoppingCart size={18} /> },
    { label: 'Refunds', href: '/admin/refunds', icon: <RotateCcw size={18} /> },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [error, setError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Check for existing session on mount
    React.useEffect(() => {
        const auth = sessionStorage.getItem('admin_auth');
        if (auth === 'true') {
            setIsAuthenticated(true);
        }
        setIsLoading(false);
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Exact password check as requested: B.P SINGH
        if (passwordInput === 'B.P SINGH') {
            setIsAuthenticated(true);
            setError(false);
            sessionStorage.setItem('admin_auth', 'true');
        } else {
            setError(true);
            // Shake effect or feedback
            setTimeout(() => setError(false), 2000);
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem('admin_auth');
        setIsAuthenticated(false);
    };

    const sidebarWidth = collapsed ? '64px' : '220px';

    const sidebarContent = (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            padding: collapsed ? '20px 0' : '20px 0',
        }}>
            {/* Logo */}
            <div style={{
                padding: collapsed ? '0 16px 20px' : '0 20px 20px',
                borderBottom: '1px solid var(--color-admin-border)',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
            }}>
                <span style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-success) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    flexShrink: 0,
                }}>S</span>
                {!collapsed && (
                    <div>
                        <div style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--color-admin-text)' }}>Sanjivani</div>
                        <div style={{ fontSize: '0.65rem', color: 'var(--color-admin-muted)', letterSpacing: '0.08em' }}>ADMIN PANEL</div>
                    </div>
                )}
            </div>

            {/* Nav */}
            <nav role="navigation" aria-label="Admin navigation" style={{ flex: 1, padding: '16px 0' }}>
                {navItems.map(item => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            title={collapsed ? item.label : undefined}
                            onClick={() => setMobileOpen(false)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                padding: collapsed ? '12px 16px' : '11px 20px',
                                margin: '2px 8px',
                                borderRadius: 'var(--radius-md)',
                                textDecoration: 'none',
                                color: isActive ? 'white' : 'var(--color-admin-muted)',
                                background: isActive ? 'var(--color-primary)' : 'transparent',
                                fontWeight: isActive ? 600 : 500,
                                fontSize: '0.88rem',
                                transition: 'all 0.2s',
                                boxShadow: isActive ? '0 4px 12px rgba(47,128,237,0.35)' : 'none',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                justifyContent: collapsed ? 'center' : 'flex-start',
                            }}
                            className="admin-nav-link"
                        >
                            <span style={{ flexShrink: 0 }}>{item.icon}</span>
                            {!collapsed && item.label}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom */}
            {!collapsed && (
                <div style={{ padding: '16px 20px', borderTop: '1px solid var(--color-admin-border)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                            width: '32px', height: '32px', borderRadius: '50%',
                            background: 'linear-gradient(135deg, #6B7A99 0%, #4A5567 100%)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: 'white', fontWeight: 700, fontSize: '0.8rem', flexShrink: 0,
                        }}>A</div>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--color-admin-text)' }}>Admin</div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--color-admin-muted)' }}>admin@sanjivani.in</div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    if (isLoading) return <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a', color: 'white' }}>Loading Admin...</div>;

    if (!isAuthenticated) {
        return (
            <div style={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#0f172a',
                padding: '24px',
                fontFamily: 'Inter, sans-serif'
            }}>
                <div className={`card ${error ? 'shake' : ''}`} style={{
                    width: '100%',
                    maxWidth: '400px',
                    padding: '40px',
                    textAlign: 'center',
                    background: '#1e293b',
                    border: '1px solid #334155',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}>
                    <div style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '16px',
                        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-success) 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 800,
                        fontSize: '1.8rem',
                        margin: '0 auto 24px',
                        boxShadow: '0 8px 16px rgba(47,128,237,0.3)'
                    }}>S</div>

                    <h1 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 800, marginBottom: '8px' }}>Admin Portal</h1>
                    <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '32px' }}>Enter the secret password to continue</p>

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ position: 'relative' }}>
                            <input
                                type="password"
                                value={passwordInput}
                                onChange={(e) => setPasswordInput(e.target.value)}
                                placeholder="••••••••"
                                className="input-base"
                                autoFocus
                                style={{
                                    width: '100%',
                                    background: '#0f172a',
                                    border: error ? '2px solid #ef4444' : '1px solid #334155',
                                    color: 'white',
                                    textAlign: 'center',
                                    fontSize: '1.1rem',
                                    letterSpacing: '0.2em',
                                    padding: '16px',
                                    borderRadius: '12px',
                                    outline: 'none',
                                    transition: 'all 0.2s'
                                }}
                            />
                            {error && (
                                <p style={{ color: '#ef4444', fontSize: '0.75rem', fontWeight: 600, marginTop: '8px', position: 'absolute', width: '100%' }}>
                                    Incorrect Password. Try again.
                                </p>
                            )}
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{
                                padding: '16px',
                                width: '100%',
                                borderRadius: '12px',
                                fontWeight: 700,
                                fontSize: '1rem',
                                marginTop: '12px',
                                boxShadow: '0 10px 15px -3px rgba(47,128,237,0.3)'
                            }}
                        >
                            Log In
                        </button>
                    </form>

                    <div style={{ marginTop: '32px' }}>
                        <Link href="/" style={{ color: '#64748b', textDecoration: 'none', fontSize: '0.82rem', fontWeight: 500 }}>
                            ← Back to Storefront
                        </Link>
                    </div>
                </div>

                <style>{`
                    .shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; }
                    @keyframes shake {
                        10%, 90% { transform: translate3d(-1px, 0, 0); }
                        20%, 80% { transform: translate3d(2px, 0, 0); }
                        30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
                        40%, 60% { transform: translate3d(4px, 0, 0); }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div style={{
            display: 'flex',
            minHeight: '100vh',
            background: 'var(--color-admin-bg)',
            color: 'var(--color-admin-text)',
            fontFamily: 'Inter, sans-serif',
        }}>
            {/* ── Desktop Sidebar ── */}
            <aside
                aria-label="Admin sidebar"
                style={{
                    width: sidebarWidth,
                    minWidth: sidebarWidth,
                    background: 'var(--color-admin-surface)',
                    borderRight: '1px solid var(--color-admin-border)',
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    bottom: 0,
                    transition: 'width 0.25s ease',
                    zIndex: 200,
                    overflowX: 'hidden',
                }}
                className="admin-sidebar-desktop"
            >
                {sidebarContent}
            </aside>

            {/* ── Mobile Backdrop ── */}
            <div
                aria-hidden={!mobileOpen}
                onClick={() => setMobileOpen(false)}
                style={{
                    display: 'none',
                    position: 'fixed', inset: 0,
                    background: 'rgba(0,0,0,0.6)',
                    zIndex: 300,
                    opacity: mobileOpen ? 1 : 0,
                    pointerEvents: mobileOpen ? 'auto' : 'none',
                    transition: 'opacity 0.3s',
                }}
                className="admin-mobile-backdrop"
            />

            {/* ── Mobile Sidebar ── */}
            <aside
                aria-label="Admin mobile sidebar"
                style={{
                    display: 'none',
                    position: 'fixed',
                    top: 0, left: 0, bottom: 0,
                    width: '220px',
                    background: 'var(--color-admin-surface)',
                    borderRight: '1px solid var(--color-admin-border)',
                    zIndex: 400,
                    transform: mobileOpen ? 'translateX(0)' : 'translateX(-100%)',
                    transition: 'transform 0.3s ease',
                }}
                className="admin-sidebar-mobile"
            >
                {sidebarContent}
            </aside>

            {/* ── Main area ── */}
            <div style={{
                flex: 1,
                marginLeft: sidebarWidth,
                transition: 'margin-left 0.25s ease',
                display: 'flex',
                flexDirection: 'column',
                minWidth: 0,
            }} className="admin-main-area">

                {/* Top bar */}
                <header
                    role="banner"
                    style={{
                        height: '60px',
                        background: 'var(--color-admin-surface)',
                        borderBottom: '1px solid var(--color-admin-border)',
                        display: 'flex',
                        alignItems: 'center',
                        padding: '0 24px',
                        gap: '12px',
                        position: 'sticky',
                        top: 0,
                        zIndex: 100,
                    }}
                >
                    {/* Collapse toggle */}
                    <button
                        onClick={() => setCollapsed(c => !c)}
                        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                        style={{
                            width: '34px', height: '34px', borderRadius: 'var(--radius-md)',
                            background: 'transparent', border: '1px solid var(--color-admin-border)',
                            color: 'var(--color-admin-muted)', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            transition: 'color 0.2s',
                        }}
                        className="collapse-btn admin-hide-mobile"
                        id="sidebar-toggle"
                    >
                        <Menu size={16} />
                    </button>

                    {/* Mobile menu btn */}
                    <button
                        onClick={() => setMobileOpen(o => !o)}
                        aria-label="Open admin menu"
                        style={{
                            display: 'none',
                            width: '34px', height: '34px', borderRadius: 'var(--radius-md)',
                            background: 'transparent', border: '1px solid var(--color-admin-border)',
                            color: 'var(--color-admin-muted)', cursor: 'pointer',
                            alignItems: 'center', justifyContent: 'center',
                            transition: 'color 0.2s',
                        }}
                        className="admin-show-mobile"
                    >
                        {mobileOpen ? <X size={16} /> : <Menu size={16} />}
                    </button>

                    {/* Breadcrumbs */}
                    <nav aria-label="Admin breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--color-admin-muted)', flex: 1 }}>
                        <Link href="/admin" style={{ color: 'var(--color-admin-muted)', textDecoration: 'none' }}>Admin</Link>
                        {pathname !== '/admin' && (
                            <>
                                <ChevronRight size={13} />
                                <span style={{ color: 'var(--color-admin-text)', fontWeight: 600 }}>
                                    {navItems.find(n => n.href === pathname)?.label}
                                </span>
                            </>
                        )}
                    </nav>

                    {/* Right actions */}
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <button
                            onClick={handleLogout}
                            aria-label="Logout"
                            title="Log Out"
                            style={{
                                width: '34px', height: '34px', borderRadius: 'var(--radius-md)',
                                background: 'transparent', border: '1px solid var(--color-admin-border)',
                                color: 'var(--color-error)', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}
                            className="collapse-btn"
                        >
                            <LogOut size={15} />
                        </button>
                        <Link
                            href="/"
                            target="_blank"
                            style={{
                                padding: '6px 14px', fontSize: '0.78rem', fontWeight: 600,
                                color: 'var(--color-admin-muted)', background: 'transparent',
                                border: '1px solid var(--color-admin-border)',
                                borderRadius: 'var(--radius-md)',
                                textDecoration: 'none',
                                display: 'flex', alignItems: 'center', gap: '6px',
                                transition: 'all 0.2s',
                                whiteSpace: 'nowrap',
                            }}
                            className="view-store-btn"
                        >
                            View Store ↗
                        </Link>
                    </div>
                </header>

                {/* Page content */}
                <main style={{ flex: 1, padding: '28px 28px' }} role="main">
                    {children}
                </main>
            </div>

            <style>{`
        .admin-nav-link:hover {
          background: rgba(255,255,255,0.06) !important;
          color: var(--color-admin-text) !important;
        }
        .collapse-btn:hover { color: var(--color-admin-text) !important; border-color: var(--color-admin-muted) !important; }
        .view-store-btn:hover { color: var(--color-admin-text) !important; border-color: var(--color-admin-muted) !important; }

        @media (max-width: 900px) {
          .admin-sidebar-desktop { display: none !important; }
          .admin-main-area { margin-left: 0 !important; }
          .admin-sidebar-mobile { display: block !important; }
          .admin-mobile-backdrop { display: block !important; }
          .admin-hide-mobile { display: none !important; }
          .admin-show-mobile { display: flex !important; }
        }
      `}</style>
        </div>
    );
}
