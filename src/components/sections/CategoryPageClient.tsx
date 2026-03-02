'use client';
import React, { useState } from 'react';
import { Grid, List, SlidersHorizontal, ChevronRight } from 'lucide-react';
import { categories, getProductsByCategory, products } from '@/lib/data/products';
import ProductCard from '@/components/ui/ProductCard';
import Link from 'next/link';

interface Props { slug: string; }

export default function CategoryPageClient({ slug }: Props) {
    const cat = categories.find(c => c.slug === slug);
    const allProducts = getProductsByCategory(slug);
    const [sort, setSort] = useState('featured');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const sorted = [...allProducts].sort((a, b) => {
        if (sort === 'price-asc') return a.price - b.price;
        if (sort === 'price-desc') return b.price - a.price;
        if (sort === 'rating') return b.rating - a.rating;
        return 0;
    });

    if (!cat) return null;

    return (
        <main>
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" style={{ background: 'white', borderBottom: '1px solid var(--color-border)', padding: '12px 0' }}>
                <div className="container-xl" style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                    <Link href="/" style={{ color: 'var(--color-text-muted)', textDecoration: 'none' }}>Home</Link>
                    <ChevronRight size={14} />
                    <span style={{ color: 'var(--color-text-primary)', fontWeight: 500 }}>{cat.name}</span>
                </div>
            </nav>

            {/* Hero banner */}
            <div style={{
                background: `linear-gradient(135deg, ${cat.bg} 0%, white 100%)`,
                borderBottom: `3px solid ${cat.color}`,
                padding: '40px 0',
            }}>
                <div className="container-xl" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <span style={{ fontSize: '3.5rem' }}>{cat.icon}</span>
                    <div>
                        <h1 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--color-text-primary)' }}>{cat.name}</h1>
                        <p style={{ color: 'var(--color-text-secondary)', marginTop: '4px' }}>{cat.description} · {sorted.length} products</p>
                    </div>
                </div>
            </div>

            {/* Toolbar */}
            <div style={{ background: 'white', borderBottom: '1px solid var(--color-border)', padding: '12px 0', position: 'sticky', top: 'var(--navbar-height-shrunk)', zIndex: 100 }}>
                <div className="container-xl" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                        Showing <strong style={{ color: 'var(--color-text-primary)' }}>{sorted.length}</strong> products
                    </span>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                        <label style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>Sort by:</label>
                        <select
                            value={sort}
                            onChange={e => setSort(e.target.value)}
                            style={{
                                border: '1.5px solid var(--color-border)',
                                borderRadius: 'var(--radius-md)',
                                padding: '6px 12px',
                                fontSize: '0.85rem',
                                fontFamily: 'Inter, sans-serif',
                                color: 'var(--color-text-primary)',
                                background: 'white',
                                cursor: 'pointer',
                                outline: 'none',
                            }}
                            aria-label="Sort products"
                        >
                            <option value="featured">Featured</option>
                            <option value="price-asc">Price: Low to High</option>
                            <option value="price-desc">Price: High to Low</option>
                            <option value="rating">Top Rated</option>
                        </select>
                        <div style={{ display: 'flex', border: '1.5px solid var(--color-border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                            {(['grid', 'list'] as const).map(mode => (
                                <button
                                    key={mode}
                                    onClick={() => setViewMode(mode)}
                                    aria-label={`${mode} view`}
                                    aria-pressed={viewMode === mode}
                                    style={{
                                        width: '36px',
                                        height: '34px',
                                        border: 'none',
                                        background: viewMode === mode ? 'var(--color-primary)' : 'white',
                                        color: viewMode === mode ? 'white' : 'var(--color-text-muted)',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        transition: 'all 0.2s',
                                    }}
                                >
                                    {mode === 'grid' ? <Grid size={15} /> : <List size={15} />}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Products */}
            <div className="section-padding container-xl">
                {sorted.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--color-text-muted)' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📦</div>
                        <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>No products in this category yet</div>
                        <p style={{ marginTop: '8px', fontSize: '0.9rem' }}>Check back soon or browse other categories.</p>
                    </div>
                ) : (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: viewMode === 'grid' ? 'repeat(auto-fill, minmax(230px, 1fr))' : '1fr',
                        gap: '20px',
                    }}>
                        {sorted.map(p => <ProductCard key={p.id} product={p} />)}
                    </div>
                )}
            </div>
        </main>
    );
}
