'use client';

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <main role="alert" className="container not-found">
      <h1>エラーが発生しました</h1>
      <p>ページの読み込みに失敗しました。時間をおいてもう一度お試しください。</p>
      <div className="btn-row">
        <button type="button" className="btn" onClick={() => reset()}>もう一度試す</button>
      </div>
    </main>
  );
}
