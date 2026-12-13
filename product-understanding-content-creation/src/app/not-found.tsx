import Link from "next/link";
export default function NotFound() { return <section className="page-content"><div className="container"><div className="eyebrow">404 / NOT FOUND</div><h1>We couldn't find that page.</h1><p>ลองกลับไปที่หน้าหลักหรือเลือกดูสินค้าอีกครั้ง</p><Link className="button button-primary" href="/">Back to Home</Link></div></section>; }
