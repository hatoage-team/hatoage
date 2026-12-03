import type { Metadata } from 'next';
import Link from 'next/link';
import ProductImage from '@/components/ProductImage';
import { notFound } from 'next/navigation';
import { fetchProductBySlug, fetchProducts, formatPrice, getProductImageSrc } from '@/lib/api';
import FadeIn from '@/components/FadeIn';
import { CartIcon } from '@/components/Icons';

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await fetchProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) return { title: '商品が見つかりません' };
  return { title: product.name, description: `${product.name}（${product.amount}）の詳細。希望小売価格 ${product.price}円。` };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);

  if (!product) notFound();

  return (
    <main className="container page">
      <nav className="crumbs" aria-label="パンくず">
        <Link href="/">ホーム</Link><span>/</span>
        <Link href="/products">商品一覧</Link><span>/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <FadeIn>
        <div className="detail">
          <div className="detail-media">
            <ProductImage
              src={getProductImageSrc(product.image)}
              alt={product.name}
              width={800}
              height={800}
              sizes="(max-width: 900px) 100vw, 520px"
              priority
            />
          </div>
          <div className="detail-info">
            <span className="pill">{product.amount}</span>
            <h1>{product.name}</h1>
            <div className="detail-price">
              <span className="price-note">希望小売価格</span>
              <p className="price">{formatPrice(product.price)}<small>円</small></p>
            </div>
            <div className="btn-row">
              <Link href={`/order/${encodeURIComponent(product.slug)}`} className="btn btn-sun"><CartIcon />購入する</Link>
              <Link href="/products" className="btn btn-ghost">商品一覧に戻る</Link>
            </div>
          </div>
        </div>
      </FadeIn>
    </main>
  );
}
