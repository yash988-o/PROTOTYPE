import { Metadata } from 'next';
import { getProductBySlug, products } from '@/lib/data/products';
import ProductDetailClient from '@/components/sections/ProductDetailClient';
import { notFound } from 'next/navigation';

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
    return products.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const product = getProductBySlug(slug);
    if (!product) return { title: 'Product Not Found — Sanjivani Clinic' };
    return {
        title: `${product.name} — Sanjivani Clinic`,
        description: product.shortDescription,
    };
}

export default async function ProductPage({ params }: Props) {
    const { slug } = await params;
    const product = getProductBySlug(slug);
    if (!product) notFound();
    return <ProductDetailClient slug={slug} />;
}
