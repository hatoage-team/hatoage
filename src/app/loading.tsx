export default function Loading() {
  return (
    <main aria-busy="true" className="container loader">
      <i aria-hidden="true" />
      <p>読み込み中…</p>
    </main>
  );
}
