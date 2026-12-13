import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact", description: "Contact Product Understanding & Content Creation." };
export default function ContactPage() {
  return <><section className="page-hero"><div className="container"><div className="eyebrow">GET IN TOUCH</div><h1>Let's Start a<br />Conversation.</h1><p>มีคำถามเกี่ยวกับผลิตภัณฑ์หรือแนวทางการเรียนรู้ ติดต่อเราได้ผ่านแบบฟอร์มด้านล่าง</p></div></section><section className="section section-white"><div className="container"><ContactForm /></div></section></>;
}
