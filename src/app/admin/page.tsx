import AdminProductList from '@/components/AdminProductList';
import PageHead from '@/components/PageHead';
import { fetchProducts } from '@/lib/api';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: '管理画面',
  robots: { index: false, follow: false }
};

export default async function AdminPage({
  searchParams
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const [{ status }, products] = await Promise.all([
    searchParams,
    fetchProducts({ noStore: true })
  ]);

  return (
    <main className="container page admin">
      <PageHead eyebrow="ADMIN" title="管理画面" />
      {status && <p className="msg-ok" role="status">{status}</p>}

      <div className="admin-grid">
        <section className="panel">
          <h2>商品追加</h2>
          <form method="POST" action="/api/admin/products" className="form">
            <label className="field">slug<input name="slug" placeholder="hatoage_small" required /></label>
            <label className="field">商品名<input name="name" placeholder="はとあげ小" required /></label>
            <label className="field">量<input name="amount" placeholder="60g" required /></label>
            <label className="field">価格<input name="price" type="number" min="0" step="1" placeholder="81" required /></label>
            <label className="field">画像ファイル名<input name="image" placeholder="hatoage_small.png" required /></label>
            <button type="submit" className="btn">追加する</button>
          </form>
        </section>

        <section className="panel">
          <h2>ニュース追加</h2>
          <form method="POST" action="/api/admin/news" className="form">
            <label className="field">日付<input name="date" type="date" required /></label>
            <label className="field">タイトル<input name="title" placeholder="ニュースタイトル" required /></label>
            <label className="field">本文<textarea name="body" placeholder="本文" rows={6} required /></label>
            <button type="submit" className="btn">追加する</button>
          </form>
        </section>
      </div>

      <AdminProductList products={products} />
    </main>
  );
}
