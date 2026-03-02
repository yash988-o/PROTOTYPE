'use client';
import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const footerLinks = {
    'Shop': [
        { label: 'Health Devices', href: '/category/health-devices' },
        { label: 'Supplements', href: '/category/supplements' },
        { label: 'Skin Care', href: '/category/skin-care' },
        { label: 'Kids Care', href: '/category/kids-care' },
    ],
    'Help': [
        { label: 'Contact Us', href: '/contact' },
        { label: 'FAQs', href: '#' },
        { label: 'Return Policy', href: '#' },
        { label: 'Shipping Info', href: '#' },
        { label: 'Track Order', href: '#' },
    ],
    'Company': [
        { label: 'About Us', href: '#' },
        { label: 'Our Pharmacy', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Privacy Policy', href: '#' },
    ],
};

export default function Footer() {
    return (
        <footer
            role="contentinfo"
            style={{
                background: 'var(--color-bg-footer)',
                borderTop: '1px solid var(--color-border)',
                paddingTop: '56px',
                paddingBottom: '28px',
            }}
        >
            <div className="container-xl">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '40px',
                    paddingBottom: '40px',
                    borderBottom: '1px solid var(--color-border)',
                }}>

                    {/* Brand column */}
                    <div style={{ gridColumn: 'span 1' }}>
                        <div style={{ marginBottom: '16px' }}>
                            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-primary)', letterSpacing: '-0.02em' }}>Sanjivani</div>
                            <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--color-success)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>Clinic</div>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '20px', maxWidth: '240px' }}>
                            Your trusted medical pharmacy delivering genuine medicines and health products nationwide with care and authenticity.
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {[
                                { icon: <MapPin size={14} />, text: '12 Health Nagar, Mumbai - 400001' },
                                { icon: <Phone size={14} />, text: '+91 98765 43210' },
                                { icon: <Mail size={14} />, text: 'care@sanjivani.in' },
                            ].map(({ icon, text }) => (
                                <div key={text} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
                                    <span style={{ color: 'var(--color-primary)', marginTop: '2px', flexShrink: 0 }}>{icon}</span>
                                    {text}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h3 style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                                {title}
                            </h3>
                            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                {links.map(link => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            style={{
                                                fontSize: '0.85rem',
                                                color: 'var(--color-text-secondary)',
                                                textDecoration: 'none',
                                                transition: 'color 0.2s',
                                            }}
                                            className="footer-link"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Newsletter column */}
                    <div>
                        <h3 style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-primary)', marginBottom: '16px' }}>
                            Newsletter
                        </h3>
                        <p style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', marginBottom: '14px', lineHeight: 1.6 }}>
                            Get health tips and exclusive offers straight to your inbox.
                        </p>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} onSubmit={e => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="your@email.com"
                                className="input-base"
                                style={{ fontSize: '0.82rem', padding: '9px 14px' }}
                                aria-label="Email for newsletter"
                            />
                            <button type="submit" className="btn btn-primary btn-sm">
                                Subscribe
                            </button>
                        </form>

                        {/* Socials */}
                        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                            {[
                                { icon: <Facebook size={16} />, label: 'Facebook', href: '#' },
                                { icon: <Instagram size={16} />, label: 'Instagram', href: '#' },
                                { icon: <Twitter size={16} />, label: 'Twitter', href: '#' },
                                { icon: <Youtube size={16} />, label: 'YouTube', href: '#' },
                            ].map(s => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    aria-label={s.label}
                                    style={{
                                        width: '34px',
                                        height: '34px',
                                        borderRadius: '50%',
                                        background: 'white',
                                        border: '1.5px solid var(--color-border)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--color-text-muted)',
                                        textDecoration: 'none',
                                        transition: 'all 0.2s',
                                    }}
                                    className="social-icon"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div style={{
                    paddingTop: '24px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                    fontSize: '0.8rem',
                    color: 'var(--color-text-muted)',
                }}>
                    <span>© 2026 Sanjivani Clinic. All rights reserved.</span>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
                        {['Visa', 'Mastercard', 'UPI', 'Net Banking', 'COD'].map(m => (
                            <span key={m} style={{
                                padding: '3px 9px',
                                background: 'white',
                                border: '1px solid var(--color-border)',
                                borderRadius: '4px',
                                fontSize: '0.72rem',
                                fontWeight: 600,
                                color: 'var(--color-text-secondary)',
                            }}>{m}</span>
                        ))}
                    </div>
                    <span>Licensed Pharmacy · Drug Lic. No. MH-2024-DP-00123</span>
                </div>
            </div>

            <style>{`
        .footer-link:hover { color: var(--color-primary) !important; }
        .social-icon:hover { border-color: var(--color-primary) !important; color: var(--color-primary) !important; background: rgba(47,128,237,0.06) !important; }
      `}</style>
        </footer>
    );
}
