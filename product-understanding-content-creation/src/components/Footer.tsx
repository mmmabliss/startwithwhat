import Link from "next/link";
import { navigation } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light"><span>PRODUCT UNDERSTANDING</span><small>&amp; CONTENT CREATION</small></Link>
          <p>Understand the Product.<br />Build the Message.<br />Create with Purpose.</p>
        </div>
        <div><h4>EXPLORE</h4>{navigation.slice(0, 3).map((n) => <Link key={n.href} href={n.href}>{n.en}</Link>)}</div>
        <div><h4>LEARN</h4><Link href="/knowledge">Knowledge Hub</Link><Link href="/resources">Free Resources</Link><Link href="/faq">FAQ</Link></div>
        <div><h4>INFORMATION</h4><Link href="/about">About</Link><Link href="/contact">Contact</Link><span className="footer-muted">Policies pending publication</span></div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} Product Understanding &amp; Content Creation. All rights reserved.</div>
    </footer>
  );
}
