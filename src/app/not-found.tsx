import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="container not-found">
      <p className="big">4<span>0</span>4</p>
      <h1>ページが見つかりませんでした</h1>
      <p>URLが間違っているか、商品が終了した可能性があります。</p>
      <div className="btn-row">
        <Link href="/" className="btn">トップへ戻る</Link>
        <Link href="/products" className="btn btn-ghost">商品一覧を見る</Link>
      </div>
    </main>
  );
}
