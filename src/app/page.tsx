import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';
import ProductCard from '@/components/ProductCard';
import { ArrowRight, MailIcon, SearchIcon } from '@/components/Icons';
import { fetchNewsList, fetchProducts } from '@/lib/api';

export const revalidate = 60;

export default async function HomePage() {
  const [products, news] = await Promise.all([fetchProducts(), fetchNewsList()]);
  const picks = products.slice(0, 4);
  const latest = [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <main>
      <div className="container">
        <section className="hero">
          <div>
            <span className="eyebrow">HATOAGE MART</span>
            <h1>ようこそ！<br /><em>はとあげマート</em>へ</h1>
            <p>美味しい「はとあげ」を出来たてでお届けする、架空のコンビニです。</p>
            <form action="/search" className="quick-search" role="search">
              <input name="q" placeholder="商品名・量・価格で探す" aria-label="商品検索" />
              <button type="submit" className="btn btn-sm"><SearchIcon />検索</button>
            </form>
            <div className="btn-row">
              <Link href="/products" className="btn btn-sun">商品一覧を見る<ArrowRight /></Link>
              <Link href="/mail" className="btn btn-ghost"><MailIcon />メール登録</Link>
            </div>
          </div>
          <div className="hero-visual">
            <Image
              src="/assets/concept.png"
              alt="はとあげマートのコンセプト画像"
              width={899}
              height={395}
              sizes="(max-width: 900px) 100vw, 600px"
              priority
            />
          </div>
        </section>

        {picks.length > 0 && (
          <FadeIn className="section">
            <div className="section-head">
              <h2>ピックアップ商品</h2>
              <Link href="/products" className="link-arrow">すべて見る<ArrowRight /></Link>
            </div>
            <div className="product-grid">
              {picks.map((product) => <ProductCard key={product.slug} product={product} />)}
            </div>
          </FadeIn>
        )}

        {latest.length > 0 && (
          <FadeIn className="section">
            <div className="section-head">
              <h2>最新のお知らせ</h2>
              <Link href="/news" className="link-arrow">一覧へ<ArrowRight /></Link>
            </div>
            <div className="news-list" style={{ maxWidth: 'none' }}>
              {latest.map((item) => {
                const id = String(item.uuid ?? item.id ?? `${item.date}-${item.title}`);
                return (
                  <Link key={id} href={`/news/${encodeURIComponent(id)}`} className="news-item">
                    <time dateTime={item.date} className="news-date">{item.date}</time>
                    <div>
                      <h3>{item.title}</h3>
                    </div>
                    <span className="arrow"><ArrowRight /></span>
                  </Link>
                );
              })}
            </div>
          </FadeIn>
        )}

        <FadeIn className="section">
          <div className="panel" style={{ background: 'linear-gradient(135deg, var(--sun-50), #fff 60%)', textAlign: 'center' }}>
            <h2>「今日のはとあげ」をメールでお届け</h2>
            <p className="hint" style={{ margin: '8px 0 20px' }}>メールアドレスを登録すると、毎日10時にメールマガジンが届きます。</p>
            <Link href="/mail" className="btn"><MailIcon />メール登録はこちら</Link>
          </div>
        </FadeIn>
      </div>
      <div style={{ height: 72 }} />
    </main>
  );
}
