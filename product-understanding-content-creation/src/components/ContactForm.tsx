'use client';
import { useState } from "react";
import Notice from "./Notice";
export default function ContactForm() {
  const [notice, setNotice] = useState(false);
  return <form className="contact-form" onSubmit={e => { e.preventDefault(); setNotice(true); }}>
    <div className="form-grid"><div className="form-field"><label htmlFor="name">Name</label><input id="name" required placeholder="Your name" /></div><div className="form-field"><label htmlFor="email">Email</label><input id="email" type="email" required placeholder="you@example.com" /></div></div>
    <div className="form-field"><label htmlFor="subject">Subject</label><input id="subject" required placeholder="What would you like to discuss?" /></div>
    <div className="form-field"><label htmlFor="message">Message</label><textarea id="message" required placeholder="Write your message..." /></div>
    <Notice>แบบฟอร์มนี้เป็น UI ต้นแบบ ยังไม่ได้เชื่อมต่อระบบส่งข้อความ จึงไม่มีการส่งหรือจัดเก็บข้อมูล</Notice>
    <button className="button button-primary" type="submit">Test Form →</button>
    {notice && <p className="form-note" role="status">นี่เป็นการทดสอบหน้าฟอร์มเท่านั้น ยังไม่มีการส่งข้อมูลออกจากเว็บไซต์</p>}
  </form>;
}
