'use client';

import { useMemo, useState } from "react";
import Link from "next/link";
import { articles } from "@/data/articles";
import { Search } from "./Icons";

export default function KnowledgeSearch() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...Array.from(new Set(articles.map(a => a.category)))];
  const filtered = useMemo(() => articles.filter(a => (category === "All" || a.category === category) && `${a.title} ${a.excerpt} ${a.category}`.toLowerCase().includes(query.toLowerCase())), [query, category]);
  return <>
    <div className="knowledge-controls">
      <label className="search-box"><Search size={17} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search articles..." aria-label="Search articles" /></label>
      <div className="filter-row">{categories.map(c => <button key={c} onClick={() => setCategory(c)} className={category === c ? "filter-chip selected" : "filter-chip"}>{c}</button>)}</div>
    </div>
    <div className="article-grid">{filtered.length ? filtered.map(a => <Link className="article-card" key={a.slug} href={`/knowledge/${a.slug}`}><span className="tag">{a.category}</span><h3>{a.title}</h3><p>{a.excerpt}</p><span className="article-read">Read Article ↗</span></Link>) : <p className="empty-state">No articles found. Try another search.</p>}</div>
  </>;
}
