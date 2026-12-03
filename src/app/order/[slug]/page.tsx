import Link from 'next/link';
import ProductImage from '@/components/ProductImage';
import { notFound } from 'next/navigation';
import { fetchProductBySlug, formatPrice, getProductImageSrc } from '@/lib/api';
import { CheckIcon } from '@/components/Icons';

export const revalidate = 60;

export default async function OrderPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);

  if (!product) notFound();

  return (
    <main className="container page">
      <section className="panel order-card">
        <div className="check"><CheckIcon /></div>
        <h1>ご注文ありがとうございます！</h1>
        <p className="hint" style={{ marginTop: 8 }}>「<strong>{product.name}</strong>（{product.amount}）」を承りました！</p>
        <div className="order-item">
          <div className="order-thumb">
            <ProductImage src={getProductImageSrc(product.image)} alt={product.name} width={192} height={192} sizes="96px" />
          </div>
          <div>
            <strong>{product.name}</strong>
            <p className="hint">{product.amount}</p>
            <p className="price" style={{ padding: 0, fontSize: 20 }}>{formatPrice(product.price)}<small>円（希望小売価格）</small></p>
          </div>
        </div>
        <div className="btn-row">
          <Link href="/" className="btn">トップへ戻る</Link>
          <Link href="/products" className="btn btn-ghost">商品一覧へ</Link>
        </div>
      </section>
    </main>
  );
}
