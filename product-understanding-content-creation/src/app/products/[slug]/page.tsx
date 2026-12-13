import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import Notice from "@/components/Notice";

export function generateStaticParams() { return products.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = products.find(p => p.slug === params.slug);
  return product ? { title: product.name, description: product.description } : {};
}
export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products.find(p => p.slug === params.slug);
  if (!product) notFound();
  const available = product.status === "Available";
  return <section className="page-content"><div className="container detail-grid">
    <div className="detail-cover"><div className={`book-cover cover-${product.cover}`}><span>PRODUCT UNDERSTANDING</span><strong>{product.slug.startsWith("product-understanding") ? <>Understand<br />Products</> : product.cover === "orange" ? <>Discover<br />What Matters</> : <>From Product<br />To Content</>}</strong><small>WORKBOOK / FRAMEWORK</small></div></div>
    <div className="detail-copy"><div className="eyebrow">{product.category} / DIGITAL PRODUCT</div><h1>{product.name}</h1><p className="detail-lead">{product.description}</p>
      <Notice>{available ? "Product preview: ราคาและช่องทางสั่งซื้อจริงยังอยู่ระหว่างเตรียมการ" : "Coming Soon — This product is planned for a future release. รายละเอียดและคุณสมบัติยังอยู่ระหว่างการพัฒนา"}</Notice>
      <div className="detail-block"><h2>What Problem Does It Solve?</h2><p>{product.problem}</p></div>
      {product.learn.length > 0 && <div className="detail-block"><h2>What You Will Learn</h2><ul>{product.learn.map(x => <li key={x}>{x}</li>)}</ul></div>}
      <div className="detail-block"><h2>Product Information</h2><p>Format: {product.type}<br />Price: {product.priceLabel}<br />Status: {product.status}</p></div>
      <button className="button button-primary disabled-button" disabled>{available ? "Purchase — Pending Integration" : "Coming Soon"}</button>
      <p className="form-note">ระบบสั่งซื้อจริงจะเปิดให้บริการหลังเชื่อมต่อระบบชำระเงินและการส่งไฟล์อย่างปลอดภัย</p>
      <p><Link href="/products" className="article-read">← Back to Products</Link></p>
    </div>
  </div></section>;
}
