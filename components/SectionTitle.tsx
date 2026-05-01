export default function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="mb-10 md:mb-14">
      <p className="text-sm tracking-[0.28em] text-gold uppercase">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">{title}</h2>
      {description ? <p className="mt-4 max-w-2xl text-zinc-300">{description}</p> : null}
    </div>
  );
}
