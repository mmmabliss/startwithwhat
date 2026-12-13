import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
export function generateStaticParams() { return articles.map(a => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const article = articles.find(a => a.slug === params.slug);
  return article ? { title: article.title, description: article.excerpt } : {};
}
export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find(a => a.slug === params.slug);
  if (!article) notFound();
  return <article className="container article-body"><div className="eyebrow">{article.category}</div><h1>{article.title}</h1><p className="article-excerpt">{article.excerpt}</p>
    <div className="toc"><strong>TABLE OF CONTENTS</strong>{article.sections.map((s,i)=><a key={s.heading} href={`#section-${i}`}>{i+1}. {s.heading}</a>)}</div>
    {article.sections.map((s,i)=><section className="article-section" id={`section-${i}`} key={s.heading}><h2>{s.heading}</h2><p>{s.body}</p></section>)}
    <div className="detail-block"><h2>Continue Learning</h2><p>สำรวจแนวทางและเครื่องมือเพิ่มเติมเพื่อพัฒนาความเข้าใจผลิตภัณฑ์</p><Link className="button button-primary" href="/products">Explore Products →</Link></div>
  </article>;
}
