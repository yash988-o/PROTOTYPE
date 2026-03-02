'use client';
import React from 'react';
import Link from 'next/link';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '@/lib/data/products';
import { useCart } from '@/lib/context/CartContext';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart();
    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
        <article
            className="card"
            style={{
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 'var(--radius-lg)',
            }}
        >
            {/* Discount Badge */}
            {discount > 0 && (
                <span className="badge badge-blue" style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    zIndex: 2,
                    fontWeight: 700,
                }}>
                    -{discount}%
                </span>
            )}

            {/* Wishlist */}
            <button
                aria-label="Add to wishlist"
                style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    zIndex: 2,
                    background: 'rgba(255,255,255,0.85)',
                    border: '1px solid var(--color-border)',
                    borderRadius: '50%',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    backdropFilter: 'blur(4px)',
                }}
                className="wishlist-btn"
            >
                <Heart size={15} color="var(--color-text-muted)" strokeWidth={1.8} />
            </button>

            {/* Image */}
            <Link href={`/product/${product.slug}`} style={{ display: 'block', textDecoration: 'none' }}>
                <div style={{
                    background: 'linear-gradient(135deg, #f8faff 0%, #eef4ff 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '200px',
                    borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
                    overflow: 'hidden',
                    transition: 'transform 0.3s ease',
                }} className="card-img-wrap">
                    <img
                        src={product.image}
                        alt={product.name}
                        style={{
                            width: '140px',
                            height: '140px',
                            objectFit: 'contain',
                            transition: 'transform 0.35s ease',
                        }}
                        className="card-img"
                        loading="lazy"
                    />
                </div>
            </Link>

            {/* Content */}
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                {/* Category */}
                <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--color-primary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    {product.category}
                </span>

                {/* Name */}
                <Link href={`/product/${product.slug}`} style={{ textDecoration: 'none' }}>
                    <h3 style={{
                        fontSize: '0.92rem',
                        fontWeight: 700,
                        color: 'var(--color-text-primary)',
                        lineHeight: 1.35,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}>
                        {product.name}
                    </h3>
                </Link>

                {/* Rating */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div className="stars" style={{ fontSize: '0.8rem' }}>
                        {[1, 2, 3, 4, 5].map(s => (
                            <span key={s} style={{ color: s <= Math.round(product.rating) ? '#F8B932' : '#E2E8F2' }}>★</span>
                        ))}
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                        {product.rating} ({product.reviewCount.toLocaleString()})
                    </span>
                </div>

                {/* Price */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '4px' }}>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                        ₹{product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                        <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', textDecoration: 'line-through' }}>
                            ₹{product.originalPrice.toLocaleString()}
                        </span>
                    )}
                </div>

                {/* Stock */}
                {!product.inStock && (
                    <span className="badge badge-red" style={{ alignSelf: 'flex-start' }}>Out of Stock</span>
                )}
                {product.inStock && product.stockCount < 10 && (
                    <span className="badge badge-orange" style={{ alignSelf: 'flex-start' }}>Only {product.stockCount} left</span>
                )}

                {/* Add to Cart */}
                <button
                    onClick={() => product.inStock && addItem(product)}
                    disabled={!product.inStock}
                    className="btn btn-primary btn-sm"
                    style={{
                        marginTop: 'auto',
                        width: '100%',
                        opacity: product.inStock ? 1 : 0.5,
                        cursor: product.inStock ? 'pointer' : 'not-allowed',
                    }}
                    aria-label={`Add ${product.name} to cart`}
                >
                    <ShoppingCart size={14} strokeWidth={2} />
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
            </div>

            <style>{`
        .card-img-wrap:hover .card-img { transform: scale(1.06); }
        .wishlist-btn:hover { border-color: #EB5757 !important; }
        .wishlist-btn:hover svg { color: #EB5757 !important; }
      `}</style>
        </article>
    );
}
