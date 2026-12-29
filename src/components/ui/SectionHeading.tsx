interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  text?: string;
  id?: string;
}

export function SectionHeading({ eyebrow, title, text, id }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 id={id} className="text-balance text-3xl font-bold leading-[1.2] text-white sm:text-4xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-base leading-[1.5] text-slate-400">{text}</p>}
    </div>
  );
}
