import type { Metadata } from "next";
import FAQ from "@/components/FAQ";
export const metadata: Metadata = { title: "FAQ", description: "Frequently asked questions about our learning resources and products." };
export default function FAQPage() {
  return <><section className="page-hero"><div className="container"><div className="eyebrow">FREQUENTLY ASKED QUESTIONS</div><h1>Good Questions.<br />Clear Answers.</h1><p>คำถามทั่วไปเกี่ยวกับแนวทางการเรียนรู้และผลิตภัณฑ์ดิจิทัล</p></div></section><section className="section section-white"><div className="container"><FAQ /></div></section></>;
}
