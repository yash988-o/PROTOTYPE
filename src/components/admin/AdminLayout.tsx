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
                            aria-label="Notifications"
                            style={{
                                width: '34px', height: '34px', borderRadius: 'var(--radius-md)',
                                background: 'transparent', border: '1px solid var(--color-admin-border)',
                                color: 'var(--color-admin-muted)', cursor: 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                position: 'relative',
                            }}
                            className="collapse-btn"
                        >
                            <Bell size={15} />
                            <span style={{
                                position: 'absolute', top: '6px', right: '6px',
                                width: '7px', height: '7px', borderRadius: '50%',
                                background: 'var(--color-error)', border: '1.5px solid var(--color-admin-surface)',
                            }} />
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
