import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import ProcessDiagram from "@/components/ProcessDiagram";
import ResourceCard from "@/components/ResourceCard";
import { products } from "@/data/products";
import { resources } from "@/data/resources";
import { site } from "@/lib/site";

export default function HomePage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "Organization", name: site.name, url: site.url, description: site.description };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <section className="hero"><div className="container hero-grid">
      <div className="hero-copy"><div className="eyebrow">A BETTER WAY TO UNDERSTAND PRODUCTS</div><h1>Understand What You Sell.<br /><span>Create Content</span><br />That Matters.</h1>
        <p>เข้าใจผลิตภัณฑ์ให้มากกว่ารายการ Feature เรียนรู้วิธีคิด วิเคราะห์ และเปลี่ยนข้อมูลที่ซับซ้อนให้กลายเป็นเนื้อหาที่สื่อสารกับลูกค้าได้จริง</p>
        <div className="hero-actions"><Link className="button button-primary" href="/products">Explore Learning Frameworks ↗</Link><Link className="button button-outline" href="/resources">Explore Free Resources</Link></div>
        <div className="hero-note">THINK CLEARLY · UNDERSTAND DEEPLY · CREATE PURPOSEFULLY</div>
      </div>
      <div className="hero-visual"><div className="visual-label">THE PRODUCT UNDERSTANDING PROCESS</div>
        <div className="flow-box"><strong>01 / Technical Information</strong><span>Features · Functions · Product Data</span></div><div className="flow-arrow">↓</div>
        <div className="flow-box highlight"><strong>02 / Product Understanding</strong><span>Context · Discovery · Business Value</span></div><div className="flow-arrow">↓</div>
        <div className="flow-box"><strong>03 / Marketing Content</strong><span>Blog · Social · Video · Communication</span></div>
        <div className="visual-foot"><span>FROM INFORMATION TO UNDERSTANDING</span><span>01 — 03</span></div>
      </div>
    </div></section>

    <section className="section section-white"><div className="container"><SectionHeading eyebrow="THE STARTING POINT" title={<>จุดเริ่มต้นของการทำงาน<br />คุณได้รับข้อมูลมาแค่นี้... ก็เริ่มทำความเข้าใจได้</>} description="เป็นเรื่องปกติที่ข้อมูลตั้งต้นจะมีจำกัด แต่เราค่อย ๆ แกะโจทย์จากสิ่งที่มี เพื่อนำไปสื่อสารให้คนอื่นเข้าใจได้จริง" />
      <div className="problem-grid">
        {[
          ["1 / INFORMATION", "มีเพียงชื่อสินค้า และความสามารถเบื้องต้นของผลิตภัณฑ์", "ได้รับข้อมูลตั้งต้นมาเพียงบางส่วน ทำให้ยังไม่เห็นภาพรวมของการทำงานทั้งหมด"],
          ["2 / FUNCTION", "ยังไม่เห็นภาพว่าระบบทำงานอย่างไร", "มีรายละเอียดทางเทคนิคอยู่ในมือ แต่ยังไม่รู้ว่าจะเรียบเรียงหรือเล่าให้คนอื่นเห็นภาพตามได้ยังไงดี"],
          ["3 / DISCOVERY", "ไม่แน่ใจ ว่าควรถามอะไรเพิ่มดี", "ยังไม่รู้ว่าข้อมูลส่วนไหนที่ยังขาดหายไป และควรเดินไปสอบถามใครเพื่อให้ได้คำตอบ"],
          ["4 / VALUE", "ยังเชื่อมโยงคุณค่าที่ลูกค้าจะได้รับได้ไม่ชัด", "รู้ว่าผลิตภัณฑ์นั้นทำอะไรได้บ้าง แต่ยังจับจุดไม่ได้ว่าความสามารถเหล่านี้ช่วยแก้ปัญหาให้ผู้ใช้ในเรื่องใด"],
          ["5 / CREATION", "เริ่มวางโครงสร้าง Content ได้ยาก", "ข้อมูลตั้งต้นที่ยังไม่ชัดเจน ทำให้จับประเด็นหลักในการสร้างเนื้อหาได้ลำบาก"],
          ["THE OPPORTUNITY", "เริ่มจากการทำความเข้าใจสิ่งนั้น ก่อนลงมือสร้าง", "ลองตั้งหลักและปรับมุมมองใหม่ เพื่อเปลี่ยนข้อมูลดิบในมือ ให้กลายเป็นคอนเทนต์ที่สื่อสารได้จริง"]
        ].map(([n, title, desc]) => <div className="problem-item" key={n}><div className="number">{n}</div><h3>{title}</h3><p>{desc}</p></div>)}
      </div>
    </div></section>

    <section className="section section-dark"><div className="container"><SectionHeading light eyebrow="OUR APPROACH" title="From Information to Understanding" description="กระบวนการ 5 ขั้นตอน ตั้งแต่รับข้อมูลไปจนถึงการพัฒนาเป็นเนื้อหาทางการตลาด" /><ProcessDiagram /></div></section>

    <section className="section section-white"><div className="container"><SectionHeading eyebrow="DIGITAL PRODUCTS" title="Tools for Better Product Understanding" description="คู่มือและ Framework ที่ช่วยให้การทำความเข้าใจผลิตภัณฑ์เป็นกระบวนการที่นำไปใช้ได้จริง" />
      <div className="product-grid">{products.map(p => <ProductCard key={p.slug} product={p} />)}</div>
      <div className="center-action"><Link className="button button-outline" href="/products">View All Products →</Link></div>
    </div></section>

    <section className="section"><div className="container"><SectionHeading eyebrow="FEATURE TO VALUE" title={<>Don't Just Repeat Features.<br />Understand Their Value.</>} description="ข้อมูลทางเทคนิคเป็นจุดเริ่มต้น แต่การสื่อสารที่ดีต้องอธิบายให้เห็นบริบทและประโยชน์ที่เกี่ยวข้องกับผู้ใช้" />
      <div className="compare-grid"><div className="compare-panel"><label>BEFORE / TECHNICAL FEATURE</label><h3>Real-time Inventory Tracking</h3><p>ระบบบันทึกและปรับปรุงข้อมูลสินค้าคงเหลือเมื่อมีรายการเคลื่อนไหว</p></div><div className="compare-panel after"><label>AFTER / BUSINESS VALUE</label><h3>Understand What It Means for the Business</h3><p>ช่วยให้ธุรกิจติดตามสถานะสินค้าคงเหลือจากรายการเคลื่อนไหว ลดความล่าช้าในการตรวจสอบข้อมูล และช่วยให้ทีมงานมีข้อมูลประกอบการตัดสินใจ</p></div></div>
    </div></section>

    <section className="section section-dark"><div className="container"><SectionHeading light eyebrow="WHO IT'S FOR" title="For People Who Turn Products into Stories." description="สำหรับผู้ที่ต้องทำความเข้าใจผลิตภัณฑ์และถ่ายทอดข้อมูลให้กลุ่มเป้าหมายเข้าใจ" />
      <div className="audience-grid">{["Marketing Professionals","Content Creators","Product Marketing","SaaS Businesses","Marketing Freelancers","Marketing Teams"].map((x,i)=><div className="audience-item" key={x}>0{i+1} — {x}</div>)}</div>
    </div></section>

    <section className="section section-white"><div className="container"><SectionHeading eyebrow="START FOR FREE" title="Start Understanding Products Better." description="เริ่มต้นจากเครื่องมือพื้นฐานสำหรับรวบรวมและจัดระเบียบข้อมูลผลิตภัณฑ์" />
      <div className="resource-grid">{resources.map((r,i)=><ResourceCard key={r.title} {...r} index={i} />)}</div>
      <div className="center-action"><Link className="button button-primary" href="/resources">Explore Free Resources →</Link></div>
    </div></section>
    <section className="cta-section"><div className="container"><div className="eyebrow">MAKE YOUR NEXT STEP COUNT</div><h2>Better Content Starts with Better Understanding.</h2><p>Build your product knowledge. Improve your thinking process. Create content with purpose.</p><Link className="button button-primary" href="/products">Explore Our Products ↗</Link></div></section>
  </>;
}
