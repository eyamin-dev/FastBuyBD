import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { categories, getCategoryBySlug } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import { ProductBrowser } from '@/components/product/ProductBrowser';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { SmartImage } from '@/components/ui/SmartImage';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) return { title: 'Category not found' };

  return {
    title: category.name,
    description: category.tagline,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) notFound();

  const products = getProductsByCategory(category.slug);

  return (
    <div className="container-page py-6">
      <Breadcrumbs items={[{ label: 'Categories', href: '/#categories' }, { label: category.name }]} />

      <div className="relative mb-6 overflow-hidden rounded-card bg-ink-900">
        <SmartImage
          src={category.image}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <span className="absolute inset-0 bg-gradient-to-r from-ink-900/90 via-ink-900/70 to-ink-900/30" />
        <div className="relative px-6 py-8 sm:px-8 sm:py-10">
          <h1 className="text-2xl font-bold text-white sm:text-3xl">{category.name}</h1>
          <p className="mt-2 max-w-xl text-sm text-white/80">{category.tagline}</p>
          <p className="mt-3 text-xs font-medium text-brand-300">
            {products.length} products available
          </p>
        </div>
      </div>

      <ProductBrowser products={products} />
    </div>
  );
}
