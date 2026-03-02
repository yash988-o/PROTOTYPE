import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Contact Us — Sanjivani Clinic',
    description: 'Get in touch with Sanjivani Clinic. Contact our pharmacists for medicine advice, order queries, or general support.',
};

export default function ContactPage() {
    return (
        <main>
            {/* Hero */}
            <section style={{ background: 'linear-gradient(135deg, #EBF4FF 0%, #F0FFF4 100%)', padding: '64px 0', borderBottom: '1px solid var(--color-border)' }}>
                <div className="container-xl" style={{ textAlign: 'center' }}>
                    <h1 className="section-heading">Contact Us</h1>
                    <p className="section-sub" style={{ maxWidth: '480px', margin: '12px auto 0' }}>
                        We&apos;re here to help. Reach out via any channel below and our team will respond within 24 hours.
                    </p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-xl">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'flex-start' }} className="contact-grid">

                        {/* Form */}
                        <div className="card" style={{ padding: '36px' }}>
                            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '24px' }}>Send us a Message</h2>
                            <form style={{ display: 'flex', flexDirection: 'column', gap: '18px' }} onSubmit={e => e.preventDefault()}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                    <div>
                                        <label htmlFor="c-fname" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>First Name</label>
                                        <input id="c-fname" type="text" placeholder="Priya" className="input-base" required />
                                    </div>
                                    <div>
                                        <label htmlFor="c-lname" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>Last Name</label>
                                        <input id="c-lname" type="text" placeholder="Sharma" className="input-base" required />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="c-email" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>Email Address</label>
                                    <input id="c-email" type="email" placeholder="your@email.com" className="input-base" required />
                                </div>
                                <div>
                                    <label htmlFor="c-phone" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>Phone (optional)</label>
                                    <input id="c-phone" type="tel" placeholder="+91 98765 43210" className="input-base" />
                                </div>
                                <div>
                                    <label htmlFor="c-subject" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>Subject</label>
                                    <select id="c-subject" className="input-base" style={{ cursor: 'pointer' }}>
                                        <option value="">Select a topic</option>
                                        <option>Order Query</option>
                                        <option>Medicine Advice</option>
                                        <option>Return / Refund</option>
                                        <option>Product Availability</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="c-message" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '6px' }}>Message</label>
                                    <textarea id="c-message" rows={4} placeholder="Describe how we can help you…" className="input-base" style={{ resize: 'vertical' }} required />
                                </div>
                                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                                    Send Message →
                                </button>
                            </form>
                        </div>

                        {/* Info */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {[
                                { icon: <Phone size={22} />, title: 'Phone', lines: ['+91 98765 43210', 'Mon–Sat, 9 AM – 7 PM'], color: 'var(--color-primary)' },
                                { icon: <Mail size={22} />, title: 'Email', lines: ['care@sanjivani.in', 'Reply within 24 hours'], color: 'var(--color-success)' },
                                { icon: <MapPin size={22} />, title: 'Address', lines: ['12 Health Nagar, Mumbai', 'Maharashtra - 400001, India'], color: '#9B51E0' },
                                { icon: <Clock size={22} />, title: 'Hours', lines: ['Pharmacy: Mon–Sun 8AM–10PM', 'Online: 24/7'], color: 'var(--color-warning)' },
                            ].map(item => (
                                <div key={item.title} className="card" style={{ padding: '22px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                                    <div style={{
                                        width: '50px', height: '50px', borderRadius: 'var(--radius-md)', flexShrink: 0,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: item.color, background: `${item.color}15`,
                                    }}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '6px' }}>{item.title}</div>
                                        {item.lines.map((l, i) => (
                                            <div key={i} style={{ fontSize: '0.85rem', color: i === 0 ? 'var(--color-text-primary)' : 'var(--color-text-muted)', fontWeight: i === 0 ? 600 : 400 }}>{l}</div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </main>
    );
}
