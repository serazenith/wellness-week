export interface TipCardProps {
  index: number;
  title: string;
  body: string;
}

export default function TipCard({ index, title, body }: TipCardProps) {
  return (
    <article className="group flex flex-col gap-3 rounded-card border border-line bg-surface p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-line-strong">
      <span
        aria-hidden="true"
        className="font-serif text-4xl italic leading-none text-subtle transition-colors duration-300 group-hover:text-lime"
      >
        {String(index).padStart(2, "0")}
      </span>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <p className="text-sm leading-relaxed text-muted">{body}</p>
    </article>
  );
}
