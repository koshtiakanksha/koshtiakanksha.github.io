import { Reveal } from "./Reveal";

interface Props {
  eyebrow: string;
  title: string;
  lead?: string;
  id?: string;
}

export function SectionHeader({ eyebrow, title, lead }: Props) {
  return (
    <Reveal className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </Reveal>
  );
}
