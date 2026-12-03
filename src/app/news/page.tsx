import Link from 'next/link';
import FadeIn from '@/components/FadeIn';
import PageHead from '@/components/PageHead';
import { ArrowRight } from '@/components/Icons';
import { fetchNewsList } from '@/lib/api';

export const revalidate = 60;

export const metadata = {
  title: 'ニュース',
  description: 'はとあげマートの最新情報・お知らせ。'
};

export default async function NewsPage() {
  const news = await fetchNewsList();

  return (
    <main className="container page">
      <PageHead eyebrow="NEWS" title="ニュース" lead="はとあげマートの最新情報・お知らせをお届けします。" />

      {news.length === 0 ? (
        <p className="empty">現在、お知らせはありません。</p>
      ) : (
        <div className="news-list">
          {news.map((item) => {
            const id = String(item.uuid ?? item.id ?? `${item.date}-${item.title}`);
            return (
              <FadeIn key={id}>
                <Link className="news-item" href={`/news/${encodeURIComponent(id)}`}>
                  <time dateTime={item.date} className="news-date">{item.date}</time>
                  <div>
                    <h2>{item.title}</h2>
                    <p className="news-excerpt">{item.body}</p>
                  </div>
                  <span className="arrow"><ArrowRight /></span>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      )}
    </main>
  );
}
