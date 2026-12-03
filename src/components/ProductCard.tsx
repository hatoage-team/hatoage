import Link from 'next/link';
import ProductImage from '@/components/ProductImage';
import { formatPrice, getProductImageSrc, type Product } from '@/lib/api';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="pcard">
      <div className="pcard-media">
        <ProductImage
          src={getProductImageSrc(product.image)}
          alt={product.name}
          width={320}
          height={320}
          sizes="(max-width: 600px) 45vw, 240px"
        />
      </div>
      <div className="pcard-body">
        <h2 className="pcard-name">
          <Link href={`/products/${encodeURIComponent(product.slug)}`}>{product.name}</Link>
        </h2>
        <span className="pill">{product.amount}</span>
        <p className="price">{formatPrice(product.price)}<small>円</small></p>
      </div>
    </article>
  );
}
