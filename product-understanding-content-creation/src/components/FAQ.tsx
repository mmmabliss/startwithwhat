'use client';

import { useState } from "react";
import { ChevronDown } from "./Icons";

const questions = [
  ["Who is this for?", "These learning resources are designed for marketing professionals, content creators, product marketers and people who need to communicate product or technical information."],
  ["Do I need a technical background?", "No specialist technical background is required to begin. The approach helps you organize what you know and identify the questions you need to ask."],
  ["What format will the products use?", "The first product is planned as a PDF workbook and practical framework. Final file details will be confirmed before sales open."],
  ["Can I purchase products now?", "The checkout and payment system has not been connected yet. This website is currently a deployable preview, not an active store."],
  ["Can I download the free resources?", "The resource page currently shows previews. Real files and a secure download flow must be added before downloads can be offered."]
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return <div className="faq-list">{questions.map(([q, a], i) => <div className="faq-item" key={q}>
    <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>{q}<ChevronDown className={open === i ? "rotated" : ""} size={18} /></button>
    {open === i && <p>{a}</p>}
  </div>)}</div>;
}
