import type { Metadata } from "next";
import ProductCatalog from "@/components/ProductCatalog";
export const metadata: Metadata = { title: "Products", description: "Explore practical product understanding workbooks and marketing frameworks." };
export default function ProductsPage() {
  return <><section className="page-hero"><div className="container"><div className="eyebrow">OUR PRODUCTS</div><h1>Knowledge You Can<br />Put Into Practice.</h1><p>เครื่องมือการเรียนรู้ที่ออกแบบมาเพื่อช่วยให้คุณเข้าใจผลิตภัณฑ์ วิเคราะห์ข้อมูล และพัฒนาการสื่อสารทางการตลาดอย่างเป็นระบบ</p></div></section><section className="page-content"><div className="container"><ProductCatalog /></div></section></>;
}
