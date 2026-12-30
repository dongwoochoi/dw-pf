export function Section({
  id,
  title,
  description,
  muted,
  children,
}: {
  id?: string;
  title: string;
  description?: string;
  muted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-20 ${muted ? "border-y border-slate-200 bg-slate-50" : ""}`}>
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-[34px]">{title}</h2>
          {description && <p className="max-w-3xl text-[17px] leading-relaxed text-slate-600">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
