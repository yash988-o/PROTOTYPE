import { Metadata } from 'next';
import { categories, getProductsByCategory } from '@/lib/data/products';
import CategoryPageClient from '@/components/sections/CategoryPageClient';
import { notFound } from 'next/navigation';

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
    return categories.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const cat = categories.find(c => c.slug === slug);
    if (!cat) return { title: 'Category Not Found' };
    return { title: `${cat.name} — Sanjivani Clinic`, description: cat.description };
}

export default async function CategoryPage({ params }: Props) {
    const { slug } = await params;
    const cat = categories.find(c => c.slug === slug);
    if (!cat) notFound();
    return <CategoryPageClient slug={slug} />;
}
