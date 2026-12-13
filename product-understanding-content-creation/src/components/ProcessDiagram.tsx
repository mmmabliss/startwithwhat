'use client';

import { useState } from "react";
const steps = [
  { title: "Information Intake", th: "รวบรวมข้อมูลที่มีอยู่", body: "Collect product names, feature lists, documents and information from relevant teams. Organize what is already known before moving forward." },
  { title: "Discovery & Questioning", th: "ตั้งคำถามเพื่อค้นหาข้อมูล", body: "Identify gaps and prepare focused questions about purpose, workflow, conditions, inputs, outputs and limitations." },
  { title: "Product Understanding", th: "ทำความเข้าใจผลิตภัณฑ์", body: "Understand how the product works, who uses it and where it fits into a real workflow." },
  { title: "Value Translation", th: "แปลงความสามารถเป็นคุณค่า", body: "Connect features and functions to relevant user needs and business value without making unsupported claims." },
  { title: "Content Development", th: "พัฒนาเป็นเนื้อหา", body: "Turn verified understanding into blogs, social posts, video scripts and other marketing materials." }
];
export default function ProcessDiagram() {
  const [active, setActive] = useState(0);
  return <div className="process-layout">
    <div className="process-tabs">{steps.map((step, i) => <button key={step.title} onClick={() => setActive(i)} className={active === i ? "process-tab active" : "process-tab"}><span>0{i + 1}</span><strong>{step.title}</strong></button>)}</div>
    <div className="process-detail" aria-live="polite"><small>STEP 0{active + 1} / 05</small><div className="process-number">0{active + 1}</div><h3>{steps[active].title}</h3><h4>{steps[active].th}</h4><p>{steps[active].body}</p></div>
  </div>;
}
