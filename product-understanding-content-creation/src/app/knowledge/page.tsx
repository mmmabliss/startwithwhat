import type { Metadata } from "next";
import KnowledgeSearch from "@/components/KnowledgeSearch";
export const metadata: Metadata = { title: "Knowledge Hub", description: "Articles about product understanding, technical information and content creation." };
export default function KnowledgePage() {
  return <><section className="page-hero"><div className="container"><div className="eyebrow">KNOWLEDGE HUB</div><h1>Think Deeper.<br />Understand Better.</h1><p>บทความและแนวคิดเกี่ยวกับการทำความเข้าใจผลิตภัณฑ์ เทคโนโลยี และการสื่อสารทางการตลาด</p></div></section><section className="page-content"><div className="container"><KnowledgeSearch /></div></section></>;
}
