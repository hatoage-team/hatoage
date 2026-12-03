'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  { href: '/', label: 'ホーム' },
  { href: '/products', label: '商品一覧' },
  { href: '/search', label: '商品検索' },
  { href: '/news', label: 'ニュース' },
  { href: 'https://religion.hatoage.wata777.f5.si/', label: 'はとあげ教', external: true },
  { href: '/mail', label: 'メール登録', cta: true }
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setIsOpen(false); }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const close = () => setIsOpen(false);
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    window.addEventListener('resize', close);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('resize', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label="はとあげマート ホーム">
          <Image src="/assets/logo.png" alt="はとあげマート" width={146} height={40} priority />
        </Link>

        <button
          type="button"
          className={`menu-trigger ${isOpen ? 'active' : ''}`}
          aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>

        <nav id="site-navigation" className={`site-nav ${isOpen ? 'open' : ''}`} aria-label="メインナビゲーション">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                {link.external ? (
                  <a href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>
                ) : (
                  <Link
                    href={link.href}
                    className={link.cta ? 'nav-cta' : undefined}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {isOpen && <button type="button" className="overlay" aria-label="メニューを閉じる" onClick={() => setIsOpen(false)} />}
    </header>
  );
}
