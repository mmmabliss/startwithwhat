import Link from "next/link";
import { Product } from "@/data/products";
import { ArrowUpRight } from "./Icons";

export default function ProductCard({ product }: { product: Product }) {
  return <article className="product-card">
    <Link href={`/products/${product.slug}`} className={`product-art art-${product.cover}`} aria-label={`View ${product.name}`}>
      <div className={`book-cover cover-${product.cover}`}>
        <span>PRODUCT UNDERSTANDING</span>
        <strong>{product.slug.startsWith("product-understanding") ? <>Understand<br />Products</> : product.cover === "orange" ? <>Discover<br />What Matters</> : <>From Product<br />To Content</>}</strong>
        <small>WORKBOOK / FRAMEWORK</small>
      </div>
    </Link>
    <div className="product-card-body">
      <div className="tag">{product.category}</div>
      <h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
      <p>{product.description}</p>
      <div className="product-card-bottom"><span>{product.priceLabel}</span><Link href={`/products/${product.slug}`}>View Details <ArrowUpRight size={14} /></Link></div>
    </div>
  </article>;
}
