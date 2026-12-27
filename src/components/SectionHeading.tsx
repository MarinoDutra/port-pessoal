interface SectionHeadingProps {
  title: string;
  description?: string;
}

/** Título padrão das seções. */
export default function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-14">
      <h2 className="text-balance font-display text-[2rem] font-bold leading-tight tracking-tight sm:text-5xl">{title}</h2>
      {description && (
        <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
