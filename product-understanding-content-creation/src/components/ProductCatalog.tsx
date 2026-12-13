'use client';
import { useState } from "react";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";
export default function ProductCatalog() {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(products.map(p => p.category)))];
  const filtered = products.filter(p => category === "All" || p.category === category);
  return <><div className="filter-row product-filters">{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={category === c ? "filter-chip selected" : "filter-chip"}>{c}</button>)}</div><div className="product-grid">{filtered.map(p => <ProductCard key={p.slug} product={p} />)}</div></>;
}
