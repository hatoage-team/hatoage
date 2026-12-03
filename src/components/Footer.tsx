import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Image src="/assets/logo.png" alt="はとあげマート" width={146} height={40} />
          <p>出来たてのはとあげをお届けする、架空のコンビニ公式サイトです。</p>
        </div>
        <ul className="footer-nav">
          <li><Link href="/products">商品一覧</Link></li>
          <li><Link href="/news">ニュース</Link></li>
          <li><Link href="/search">商品検索</Link></li>
          <li><Link href="/mail">メール登録</Link></li>
        </ul>
      </div>
      <div className="container footer-copy">© 2026 はとあげマート</div>
    </footer>
  );
}
