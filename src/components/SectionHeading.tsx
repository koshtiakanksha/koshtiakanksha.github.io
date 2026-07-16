import { Reveal } from "./motion";

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}

export function SectionHeading({ eyebrow, title, description, id }: Props) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <p className="eyebrow" id={id ? `${id}-eyebrow` : undefined}>
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-cream-200/80">
          {description}
        </p>
      )}
    </Reveal>
  );
}
