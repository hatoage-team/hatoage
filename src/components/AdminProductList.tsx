'use client';

import { useState } from 'react';
import type { Product } from '@/lib/api';

type Props = { products: Product[] };

type DraftProduct = Product & { price: string };

export default function AdminProductList({ products }: Props) {
  const [rows, setRows] = useState<DraftProduct[]>(() =>
    products.map((product) => ({ ...product, price: String(product.price) }))
  );
  const [status, setStatus] = useState('');
  const [busySlug, setBusySlug] = useState<string | null>(null);

  const updateField = (slug: string, key: keyof DraftProduct, value: string) => {
    setRows((prev) => prev.map((row) => row.slug === slug ? { ...row, [key]: value } : row));
  };

  const updateProduct = async (slug: string) => {
    const row = rows.find((item) => item.slug === slug);
    if (!row) return;

    const price = Number(row.price);
    if (!Number.isFinite(price) || price < 0) {
      setStatus('価格は0以上の数値で入力してください。');
      return;
    }

    setBusySlug(slug);
    try {
      const response = await fetch(`/api/admin/products/${encodeURIComponent(slug)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: row.name, amount: row.amount, price, image: row.image })
      });
      const result = await response.json().catch(() => ({}));
      setStatus(response.ok ? '更新しました。' : `更新に失敗しました: ${result.message ?? 'unknown error'}`);
    } catch {
      setStatus('更新に失敗しました。ネットワークを確認してください。');
    } finally {
      setBusySlug(null);
    }
  };

  const removeProduct = async (slug: string) => {
    if (!window.confirm('この商品を削除しますか？')) return;

    setBusySlug(slug);
    try {
      const response = await fetch(`/api/admin/products/${encodeURIComponent(slug)}`, { method: 'DELETE' });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setStatus(`削除に失敗しました: ${result.message ?? 'unknown error'}`);
        return;
      }
      setRows((prev) => prev.filter((row) => row.slug !== slug));
      setStatus('削除しました。');
    } catch {
      setStatus('削除に失敗しました。ネットワークを確認してください。');
    } finally {
      setBusySlug(null);
    }
  };

  return (
    <section className="panel">
      <h2>登録済み商品</h2>
      {status && <p role="status" className={status.includes('失敗') || status.includes('入力') ? 'msg-error' : 'msg-ok'} style={{ marginBottom: 14 }}>{status}</p>}
      {rows.length === 0 ? <p className="empty">商品がありません。</p> : rows.map((product) => (
        <div key={product.slug} className="admin-row">
          <span className="admin-slug">{product.slug}</span>
          <label className="field">商品名<input value={product.name} onChange={(e) => updateField(product.slug, 'name', e.target.value)} /></label>
          <label className="field">量<input value={product.amount} onChange={(e) => updateField(product.slug, 'amount', e.target.value)} /></label>
          <label className="field">価格<input type="number" min="0" value={product.price} onChange={(e) => updateField(product.slug, 'price', e.target.value)} /></label>
          <label className="field">画像<input value={product.image} onChange={(e) => updateField(product.slug, 'image', e.target.value)} /></label>
          <div className="btn-row">
            <button type="button" className="btn btn-sm" disabled={busySlug !== null} onClick={() => updateProduct(product.slug)}>更新</button>
            <button type="button" className="btn btn-sm btn-danger" disabled={busySlug !== null} onClick={() => removeProduct(product.slug)}>削除</button>
          </div>
        </div>
      ))}
    </section>
  );
}
