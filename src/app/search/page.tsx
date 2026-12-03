import ProductCard from '@/components/ProductCard';
import PageHead from '@/components/PageHead';
import { SearchIcon } from '@/components/Icons';
import { fetchProducts } from '@/lib/api';
import Link from 'next/link';

export const revalidate = 60;

export const metadata = {
  title: '商品検索',
  description: 'はとあげマートの商品を商品名・量・価格・slugから検索。'
};

const normalize = (value: string | number) => String(value).toLocaleLowerCase('ja-JP').replace(/\s+/g, '');
const suggestions = ['スパイス', 'チーズ', 'レッド', 'はと', '120g'];

export default async function SearchPage({
  searchParams
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [{ q = '' }, products] = await Promise.all([searchParams, fetchProducts()]);
  const query = q.trim();
  const normalizedQuery = normalize(query);
  const matched = normalizedQuery
    ? products.filter((product) =>
        normalize(product.name).includes(normalizedQuery) ||
        normalize(product.amount).includes(normalizedQuery) ||
        normalize(product.price).includes(normalizedQuery) ||
        normalize(product.slug).includes(normalizedQuery)
      )
    : [];

  return (
    <main className="container page">
      <PageHead eyebrow="SEARCH" title="商品検索" lead="商品名・量・価格などから探せます。" />

      <form method="get" className="search-form" role="search">
        <input name="q" defaultValue={query} placeholder="例: チーズ、120g、180" aria-label="商品検索" />
        <button type="submit" className="btn"><SearchIcon />検索</button>
      </form>

      {!query ? (
        <div className="chips" aria-label="検索のヒント">
          {suggestions.map((word) => (
            <Link key={word} href={`/search?q=${encodeURIComponent(word)}`} className="chip">{word}</Link>
          ))}
        </div>
      ) : matched.length === 0 ? (
        <p className="empty" style={{ marginTop: 28 }}>「{query}」に一致する商品はありません。別のキーワードをお試しください。</p>
      ) : (
        <>
          <p className="result-count">「{query}」の検索結果 <strong>{matched.length}件</strong></p>
          <div className="product-grid">
            {matched.map((product) => <ProductCard key={product.slug} product={product} />)}
          </div>
        </>
      )}
    </main>
  );
}
