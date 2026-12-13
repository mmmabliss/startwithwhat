import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ResourceCard from "@/components/ResourceCard";
import Notice from "@/components/Notice";
import { resources } from "@/data/resources";
export const metadata: Metadata = { title: "Free Resources", description: "Preview free product information and discovery resources." };
export default function ResourcesPage() {
  return <><section className="page-hero"><div className="container"><div className="eyebrow">FREE LEARNING MATERIALS</div><h1>Start with the Right<br />Questions.</h1><p>แหล่งข้อมูลเบื้องต้นสำหรับฝึกการรวบรวมข้อมูล ตั้งคำถาม และวิเคราะห์ผลิตภัณฑ์</p></div></section><section className="page-content"><div className="container"><div className="resource-list-grid">{resources.map((r,i)=><ResourceCard key={r.title} {...r} index={i} />)}</div><Notice>หน้านี้เป็นตัวอย่างการนำเสนอ Free Resources ยังไม่ได้เชื่อมต่อระบบดาวน์โหลดไฟล์หรือระบบจัดเก็บ Email การสมัครรับข่าวสารจะต้องมี Consent แยกต่างหากและสมัครใจเท่านั้น</Notice></div></section></>;
}
