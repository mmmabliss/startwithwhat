'use client';

import Link from "next/link";
import { useState } from "react";
import { navigation } from "@/lib/site";
import { Menu, X } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [english, setEnglish] = useState(false);
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span>PRODUCT UNDERSTANDING</span>
          <small>&amp; CONTENT CREATION</small>
        </Link>
        <nav className={open ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {english ? item.en : item.th}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="language-toggle" onClick={() => setEnglish(!english)} aria-label="Switch language">
            {english ? "EN / TH" : "TH / EN"}
          </button>
          <Link className="button button-primary nav-cta" href="/products">Explore Products <span>↗</span></Link>
          <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
