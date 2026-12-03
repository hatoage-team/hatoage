import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchNewsByUuid, fetchNewsList } from '@/lib/api';

export const revalidate = 60;

export async function generateStaticParams() {
  const news = await fetchNewsList();
  return news
    .map((item) => item.uuid ?? item.id)
    .filter((id): id is string | number => id !== undefined)
    .map((id) => ({ uuid: String(id) }));
}

export async function generateMetadata({ params }: { params: Promise<{ uuid: string }> }): Promise<Metadata> {
  const { uuid } = await params;
  const article = await fetchNewsByUuid(uuid);
  if (!article) return { title: '記事が見つかりません' };
  return { title: article.title, description: article.body };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ uuid: string }> }) {
  const { uuid } = await params;
  const article = await fetchNewsByUuid(uuid);

  if (!article) notFound();

  return (
    <main className="container page">
      <nav className="crumbs" aria-label="パンくず">
        <Link href="/">ホーム</Link><span>/</span>
        <Link href="/news">ニュース</Link><span>/</span>
        <span aria-current="page">記事</span>
      </nav>
      <article className="article">
        <time dateTime={article.date} className="news-date">{article.date}</time>
        <h1>{article.title}</h1>
        <p className="article-body">{article.body}</p>
        <p className="article-meta">記事ID: {article.uuid ?? article.id}</p>
        <div className="btn-row" style={{ marginTop: 28 }}>
          <Link href="/news" className="btn btn-ghost">← ニュース一覧へ戻る</Link>
        </div>
      </article>
    </main>
  );
}
