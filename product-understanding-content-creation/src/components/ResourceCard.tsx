import { FileText } from "./Icons";

export default function ResourceCard({ title, description, format, index }: { title: string; description: string; format: string; index: number }) {
  return <article className="resource-card">
    <div className="resource-preview"><div className="paper"><span>RESOURCE / 0{index + 1}</span><FileText size={28} /><b>{title}</b></div></div>
    <div className="tag">FREE RESOURCE</div><h3>{title}</h3><p>{description}</p>
    <div className="resource-bottom"><span>{format}</span><span className="pending-label">Preview only</span></div>
  </article>;
}
