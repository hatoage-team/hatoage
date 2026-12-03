import FadeIn from '@/components/FadeIn';
import PageHead from '@/components/PageHead';
import ProductCard from '@/components/ProductCard';
import { fetchProducts } from '@/lib/api';

export const revalidate = 60;

export const metadata = {
  title: '商品一覧',
  description: 'はとあげマートの商品一覧。'
};

export default async function ProductsPage() {
  const products = await fetchProducts();

  return (
    <main className="container page">
      <PageHead eyebrow="PRODUCTS" title="商品一覧" lead={products.length ? `全${products.length}商品。気になる商品をタップして詳細を見てみましょう。` : undefined} />

      {products.length === 0 ? (
        <p className="empty">現在、商品はありません。</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <FadeIn key={product.slug}><ProductCard product={product} /></FadeIn>
          ))}
        </div>
      )}
    </main>
  );
}
